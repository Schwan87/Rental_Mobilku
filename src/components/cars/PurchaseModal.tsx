"use client";

import { useState } from "react";
import { Car, Sale } from "@/types";
import { useSaleStore } from "@/store/useSaleStore";
import { formatIDR } from "@/lib/utils";
import { X, DollarSign, CreditCard, CheckCircle2, User, Phone, Mail } from "lucide-react";

interface PurchaseModalProps {
  car: Car;
  onClose: () => void;
}

export default function PurchaseModal({ car, onClose }: PurchaseModalProps) {
  const { addSale } = useSaleStore();

  const [purchaseType, setPurchaseType] = useState<"Cash" | "Kredit">("Kredit");
  const [dpPercent, setDpPercent] = useState(20); // 20% DP
  const [tenorMonths, setTenorMonths] = useState(36); // 36 Bulan
  const [paymentMethod, setPaymentMethod] = useState("Transfer Mandiri Corporate");

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");

  const [completedSale, setCompletedSale] = useState<Sale | null>(null);

  // Credit calculation formulas (8% annual interest simulation)
  const dpAmount = Math.round((car.buyPrice * dpPercent) / 100);
  const principal = car.buyPrice - dpAmount;
  const interestRate = 0.08 * (tenorMonths / 12);
  const totalLoanWithInterest = principal * (1 + interestRate);
  const monthlyInstallment = purchaseType === "Cash" ? 0 : Math.round(totalLoanWithInterest / tenorMonths);

  const handleSubmitPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !userPhone) {
      alert("Harap isi seluruh data diri Anda!");
      return;
    }

    const created = addSale({
      carId: car.id,
      car,
      userId: `usr-${Date.now()}`,
      userName,
      userEmail,
      userPhone,
      purchaseType,
      downPayment: purchaseType === "Cash" ? car.buyPrice : dpAmount,
      monthlyInstallment,
      tenorMonths: purchaseType === "Cash" ? 0 : tenorMonths,
      grandTotal: car.buyPrice,
      paymentMethod,
      paymentStatus: "Lunas",
      saleStatus: "Diproses",
    });

    setCompletedSale(created);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl border border-slate-700 shadow-2xl p-6 my-8 text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {completedSale ? (
          /* Sale Receipt View */
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Transaksi Pembelian Terdaftar!</h2>
              <p className="text-sm text-slate-400 mt-1">Kode SPK: <span className="text-amber-400 font-mono font-bold">{completedSale.saleCode}</span></p>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-left space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Unit Mobil:</span>
                <span className="font-bold text-white">{car.name} ({car.year})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Skema Pembelian:</span>
                <span className="font-bold text-amber-300">{completedSale.purchaseType}</span>
              </div>
              {completedSale.purchaseType === "Kredit" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Down Payment (DP):</span>
                    <span className="text-slate-200">{formatIDR(completedSale.downPayment)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Cicilan Per Bulan:</span>
                    <span className="text-blue-400 font-semibold">{formatIDR(completedSale.monthlyInstallment)} x {completedSale.tenorMonths} Bulan</span>
                  </div>
                </>
              )}
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-800">
                <span className="text-white">Harga On The Road (OTR):</span>
                <span className="text-amber-400">{formatIDR(completedSale.grandTotal)}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Tim Advisor Sales kami telah menerima berkas pengajuan Anda dan akan menghubungi ke WhatsApp <span className="text-blue-400">{completedSale.userPhone}</span> untuk penandatanganan SPK.
            </p>

            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm w-full transition-all shadow-lg shadow-amber-500/30"
            >
              Tutup Modal
            </button>
          </div>
        ) : (
          /* Form View */
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Pengajuan Pembelian Unit</span>
              <h2 className="text-2xl font-bold text-white mt-1">{car.name}</h2>
              <p className="text-xs text-slate-400">Harga OTR Jakarta: <span className="text-amber-300 font-bold">{formatIDR(car.buyPrice)}</span></p>
            </div>

            <form onSubmit={handleSubmitPurchase} className="space-y-6">
              {/* Type Switcher */}
              <div className="flex items-center gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPurchaseType("Cash")}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                    purchaseType === "Cash"
                      ? "bg-amber-500 text-slate-950 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Pembelian Cash Keras
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseType("Kredit")}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                    purchaseType === "Kredit"
                      ? "bg-amber-500 text-slate-950 shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Simulasi Cicilan Kredit
                </button>
              </div>

              {/* Credit Slider Controls */}
              {purchaseType === "Kredit" && (
                <div className="space-y-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-2">
                      <span className="text-slate-300">Down Payment (DP %): {dpPercent}%</span>
                      <span className="text-amber-400 font-bold">{formatIDR(dpAmount)}</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={50}
                      step={5}
                      value={dpPercent}
                      onChange={(e) => setDpPercent(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Pilih Tenor Cicilan</label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {[12, 24, 36, 48, 60, 72].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTenorMonths(t)}
                          className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                            tenorMonths === t
                              ? "bg-amber-500/20 border-amber-500 text-amber-300"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {t} Bln
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Buyer Info */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white">Data Pemesan / STNK</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Nama Lengkap SESUAI KTP"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Aktif"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Nomor HP/WA"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Metode Pembayaran Booking Fee / DP</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {["Transfer BCA", "Mandiri Corporate", "Bank BRI", "BCA Finance Leasing", "Mandiri Tunas Finance"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`p-2.5 rounded-lg text-xs font-semibold border transition-all ${
                        paymentMethod === m
                          ? "bg-amber-500 text-slate-950 border-amber-400"
                          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary Table */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Harga Mobil (OTR):</span>
                  <span>{formatIDR(car.buyPrice)}</span>
                </div>
                {purchaseType === "Kredit" ? (
                  <>
                    <div className="flex justify-between text-slate-400">
                      <span>Uang Muka (DP {dpPercent}%):</span>
                      <span className="text-amber-400 font-bold">{formatIDR(dpAmount)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                      <span>Estimasi Cicilan per Bulan:</span>
                      <span className="text-blue-400">{formatIDR(monthlyInstallment)} / Bln ({tenorMonths}x)</span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                    <span>Total Pelunasan Cash:</span>
                    <span className="text-amber-400">{formatIDR(car.buyPrice)}</span>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:opacity-90 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all"
              >
                Ajukan Pembelian SPK Sekarang
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
