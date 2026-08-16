"use client";

import { useState } from "react";
import { useRentalStore } from "@/store/useRentalStore";
import { RentalStatus, PaymentStatus } from "@/types";
import { formatIDR } from "@/lib/utils";
import { CalendarCheck, Search, CheckCircle2, XCircle, Clock, Eye } from "lucide-react";

export default function AdminRentalPage() {
  const { rentals, updateRentalStatus, updatePaymentStatus, deleteRental } = useRentalStore();
  const [search, setSearch] = useState("");

  const filteredRentals = rentals.filter(
    (r) =>
      r.bookingCode.toLowerCase().includes(search.toLowerCase()) ||
      r.userName.toLowerCase().includes(search.toLowerCase()) ||
      r.car?.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Kelola Pemesanan Rental Mobil</h1>
        <p className="text-xs text-slate-400">Konfirmasi booking, ubah status sewa, dan pantau pengembalian deposit.</p>
      </div>

      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari kode booking, nama, atau mobil..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
          />
        </div>
        <span className="text-xs text-slate-400 font-mono">Total: {filteredRentals.length} Pemesanan</span>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Kode Booking</th>
                <th className="p-4">Mobil & Penyewa</th>
                <th className="p-4">Periode Sewa</th>
                <th className="p-4">Total Biaya</th>
                <th className="p-4">Status Pembayaran</th>
                <th className="p-4">Status Rental</th>
                <th className="p-4 text-right">Aksi Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredRentals.map((rental) => (
                <tr key={rental.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-blue-400">{rental.bookingCode}</td>
                  <td className="p-4">
                    <p className="font-bold text-white">{rental.car?.name}</p>
                    <p className="text-[10px] text-slate-400">{rental.userName} ({rental.userPhone})</p>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-slate-200">{rental.startDate} s/d {rental.endDate}</p>
                    <p className="text-[10px] text-slate-400">{rental.totalDays} Hari</p>
                  </td>
                  <td className="p-4 font-bold text-emerald-400">{formatIDR(rental.grandTotal)}</td>
                  <td className="p-4">
                    <select
                      value={rental.paymentStatus}
                      onChange={(e) => updatePaymentStatus(rental.id, e.target.value as PaymentStatus)}
                      className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-200 cursor-pointer"
                    >
                      <option value="Belum Dibayar">Belum Dibayar</option>
                      <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                      <option value="Lunas">Lunas</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      rental.rentalStatus === "Selesai"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : rental.rentalStatus === "Berjalan"
                        ? "bg-blue-500/20 text-blue-300"
                        : rental.rentalStatus === "Diproses"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}>
                      {rental.rentalStatus}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-1">
                    <select
                      value={rental.rentalStatus}
                      onChange={(e) => updateRentalStatus(rental.id, e.target.value as RentalStatus)}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                    >
                      <option value="Menunggu">Menunggu</option>
                      <option value="Diproses">Diproses</option>
                      <option value="Berjalan">Berjalan</option>
                      <option value="Selesai">Selesai</option>
                      <option value="Dibatalkan">Dibatalkan</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
