"use client";

import { useState } from "react";
import { Car, Rental } from "@/types";
import { useRentalStore } from "@/store/useRentalStore";
import { usePromoStore } from "@/store/usePromoStore";
import { formatIDR, calculateDaysBetween } from "@/lib/utils";
import DragDropUpload from "@/components/ui/DragDropUpload";
import { X, Calendar, User, Mail, Phone, CheckCircle2, Ticket } from "lucide-react";

interface BookingModalProps {
  car: Car;
  onClose: () => void;
}

export default function BookingModal({ car, onClose }: BookingModalProps) {
  const { addRental } = useRentalStore();
  const { verifyPromoCode } = usePromoStore();

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(tomorrow);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [ktpFileName, setKtpFileName] = useState("");
  const [simFileName, setSimFileName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Transfer Bank BCA");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; amount: number } | null>(null);
  const [promoError, setPromoError] = useState("");

  const [completedRental, setCompletedRental] = useState<Rental | null>(null);

  // Calculations
  const days = calculateDaysBetween(startDate, endDate);
  const subtotal = days * car.rentPricePerDay;
  const tax = Math.round(subtotal * 0.11);
  const deposit = 1000000;
  const discount = appliedPromo ? appliedPromo.amount : 0;
  const grandTotal = Math.max(0, subtotal + tax + deposit - discount);

  const handleApplyPromo = () => {
    setPromoError("");
    const promo = verifyPromoCode(promoInput);
    if (!promo) {
      setPromoError("Kode promo tidak ditemukan atau sudah kadaluarsa!");
      return;
    }

    let calcDiscount = 0;
    if (promo.discountType === "Percentage") {
      calcDiscount = Math.round((subtotal * promo.value) / 100);
      if (promo.maxDiscount && calcDiscount > promo.maxDiscount) {
        calcDiscount = promo.maxDiscount;
      }
    } else {
      calcDiscount = promo.value;
    }

    setAppliedPromo({ code: promo.code, amount: calcDiscount });
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !userPhone) {
      alert("Harap lengkapi seluruh data diri Anda!");
      return;
    }

    const created = addRental({
      carId: car.id,
      car,
      userId: `usr-${Date.now()}`,
      userName,
      userEmail,
      userPhone,
      ktpUrl: ktpFileName || "ktp_verified.jpg",
      simUrl: simFileName || "sim_verified.jpg",
      startDate,
      endDate,
      totalDays: days,
      dailyRate: car.rentPricePerDay,
      taxAmount: tax,
      discountAmount: discount,
      depositAmount: deposit,
      grandTotal,
      paymentMethod,
      paymentStatus: "Lunas",
      rentalStatus: "Menunggu",
    });

    setCompletedRental(created);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-[#334155] shadow-2xl p-6 sm:p-8 my-8 text-[#F8FAFC]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#1F2937] text-[#94A3B8] hover:text-white hover:bg-slate-700 transition-colors border border-[#334155]"
        >
          <X className="w-5 h-5" />
        </button>

        {completedRental ? (
          /* Receipt View */
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-heading font-extrabold text-white">Booking Rental Berhasil!</h2>
              <p className="text-sm text-[#94A3B8] mt-1">Kode Booking Anda: <span className="text-[#2563EB] font-mono font-bold">{completedRental.bookingCode}</span></p>
            </div>

            <div className="bg-[#111827] p-5 rounded-2xl border border-[#334155] text-left space-y-3 text-sm">
              <div className="flex justify-between border-b border-[#334155] pb-2">
                <span className="text-[#94A3B8]">Mobil:</span>
                <span className="font-bold text-white">{car.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Durasi Sewa:</span>
                <span className="text-slate-200">{completedRental.startDate} s/d {completedRental.endDate} ({completedRental.totalDays} Hari)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Penyewa:</span>
                <span className="text-slate-200">{completedRental.userName} ({completedRental.userPhone})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Metode Pembayaran:</span>
                <span className="text-slate-200">{completedRental.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#334155]">
                <span className="text-white">Total Akhir:</span>
                <span className="text-[#22C55E]">{formatIDR(completedRental.grandTotal)}</span>
              </div>
            </div>

            <p className="text-xs text-[#94A3B8]">
              Instruksi konfirmasi telah dikirim ke email <span className="text-[#2563EB] font-semibold">{completedRental.userEmail}</span>. CS kami akan segera menghubungi Anda.
            </p>

            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm w-full transition-all shadow-lg shadow-[#2563EB]/30"
            >
              Tutup Modal Booking
            </button>
          </div>
        ) : (
          /* Form View */
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Formulir Booking Rental</span>
              <h2 className="text-2xl font-heading font-extrabold text-white mt-1">{car.name}</h2>
              <p className="text-xs text-[#94A3B8]">Tarif Sewa: <span className="text-blue-400 font-bold">{formatIDR(car.rentPricePerDay)} / Hari</span></p>
            </div>

            <form onSubmit={handleSubmitBooking} className="space-y-6">
              {/* Date Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#111827] p-4 rounded-2xl border border-[#334155]">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#2563EB]" />
                    Mulai Tanggal Sewa
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0F172A] border border-[#334155] rounded-xl text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#2563EB]" />
                    Selesai Tanggal Sewa
                  </label>
                  <input
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0F172A] border border-[#334155] rounded-xl text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                </div>
              </div>

              {/* Personal Data */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white">Data Diri Penyewa</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#111827] border border-[#334155] rounded-xl text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Alamat Email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#111827] border border-[#334155] rounded-xl text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Nomor HP/WA"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#111827] border border-[#334155] rounded-xl text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                </div>
              </div>

              {/* Drag & Drop File Uploaders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DragDropUpload
                  label="Foto KTP Asli (Drag & Drop)"
                  onFileSelect={(name) => setKtpFileName(name)}
                />
                <DragDropUpload
                  label="Foto SIM A Aktif (Drag & Drop)"
                  onFileSelect={(name) => setSimFileName(name)}
                />
              </div>

              {/* Promo Code Input */}
              <div className="bg-[#111827] p-4 rounded-2xl border border-[#334155]">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
                    <input
                      type="text"
                      placeholder="Kode Promo (cth: GENTA15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-[#0F172A] border border-[#334155] rounded-xl text-sm text-white uppercase placeholder:normal-case focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-[#1F2937] hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-[#334155] transition-colors"
                  >
                    Gunakan
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-xs text-[#22C55E] mt-2 font-medium">
                    ✓ Promo {appliedPromo.code} berhasil! Hemat {formatIDR(appliedPromo.amount)}
                  </p>
                )}
                {promoError && <p className="text-xs text-[#EF4444] mt-2 font-medium">{promoError}</p>}
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Metode Pembayaran</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Transfer Bank BCA", "Bank Mandiri", "Credit Card", "Cash Showroom"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        paymentMethod === m
                          ? "bg-[#2563EB] text-white border-[#2563EB]"
                          : "bg-[#111827] text-[#94A3B8] border-[#334155] hover:text-white"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Total Summary */}
              <div className="bg-[#111827] p-4 rounded-2xl border border-[#334155] space-y-2 text-xs">
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Sewa ({days} hari x {formatIDR(car.rentPricePerDay)}):</span>
                  <span>{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>PPN (11%):</span>
                  <span>{formatIDR(tax)}</span>
                </div>
                <div className="flex justify-between text-[#94A3B8]">
                  <span>Deposit Jaminan (Dikembalikan):</span>
                  <span>{formatIDR(deposit)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#22C55E] font-semibold">
                    <span>Potongan Promo ({appliedPromo?.code}):</span>
                    <span>-{formatIDR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-[#334155]">
                  <span>Total Pembayaran:</span>
                  <span className="text-[#2563EB]">{formatIDR(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-indigo-600 hover:opacity-90 text-white font-bold text-sm shadow-xl shadow-[#2563EB]/30 transition-all"
              >
                Konfirmasi & Bayar Sekarang
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
