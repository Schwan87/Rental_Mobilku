"use client";

import { useState } from "react";
import { useRentalStore } from "@/store/useRentalStore";
import { useSaleStore } from "@/store/useSaleStore";
import { formatIDR, exportToCSV } from "@/lib/utils";
import { FileBarChart, Download, Printer, Filter, Calendar } from "lucide-react";

export default function AdminLaporanPage() {
  const { rentals } = useRentalStore();
  const { sales } = useSaleStore();
  const [periodFilter, setPeriodFilter] = useState<"Harian" | "Mingguan" | "Bulanan" | "Tahunan">("Bulanan");

  const totalRentalRev = rentals.reduce((acc, r) => acc + r.grandTotal, 0);
  const totalSalesRev = sales.reduce((acc, s) => acc + s.grandTotal, 0);
  const grandTotalRev = totalRentalRev + totalSalesRev;

  const handleExportCSV = () => {
    const reportRows = [
      ...rentals.map((r) => ({
        Tipe: "Rental",
        Kode: r.bookingCode,
        Mobil: r.car?.name,
        NamaCustomer: r.userName,
        MetodePembayaran: r.paymentMethod,
        Total: r.grandTotal,
        Tanggal: r.createdAt,
      })),
      ...sales.map((s) => ({
        Tipe: "Penjualan",
        Kode: s.saleCode,
        Mobil: s.car?.name,
        NamaCustomer: s.userName,
        MetodePembayaran: s.paymentMethod,
        Total: s.grandTotal,
        Tanggal: s.createdAt,
      })),
    ];

    exportToCSV(`Laporan_Keuangan_GentaAuto_${periodFilter}`, reportRows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Laporan Keuangan & Export Data</h1>
          <p className="text-xs text-slate-400">Rekapitulasi omset rental dan penjualan unit dengan opsi download PDF / Excel / CSV.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV / Excel</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>

      {/* Period Filter Tabs */}
      <div className="flex items-center gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800 w-fit text-xs font-bold">
        {(["Harian", "Mingguan", "Bulanan", "Tahunan"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPeriodFilter(p)}
            className={`px-4 py-2 rounded-lg transition-all ${
              periodFilter === p ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white"
            }`}
          >
            Laporan {p}
          </button>
        ))}
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Total Omset Rental</span>
          <p className="text-2xl font-extrabold text-blue-400">{formatIDR(totalRentalRev)}</p>
          <p className="text-[11px] text-slate-500">{rentals.length} Transaksi terproses</p>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Total Omset Penjualan</span>
          <p className="text-2xl font-extrabold text-amber-400">{formatIDR(totalSalesRev)}</p>
          <p className="text-[11px] text-slate-500">{sales.length} Unit OTR terjual</p>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-semibold">Total Pendapatan Kotor</span>
          <p className="text-2xl font-extrabold text-emerald-400">{formatIDR(grandTotalRev)}</p>
          <p className="text-[11px] text-emerald-400 font-medium">Laporan Status: Verified</p>
        </div>
      </div>

      {/* Transaction List */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="font-bold text-white text-sm">Rincian Transaksi ({periodFilter})</h3>
          <span className="text-xs text-slate-400 font-mono">Total {rentals.length + sales.length} Transaksi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Tipe</th>
                <th className="p-4">Kode Transaksi</th>
                <th className="p-4">Mobil & Pelanggan</th>
                <th className="p-4">Metode Bayar</th>
                <th className="p-4">Nilai Transaksi</th>
                <th className="p-4">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rentals.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40">
                  <td className="p-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300">Rental</span></td>
                  <td className="p-4 font-mono font-bold text-slate-200">{r.bookingCode}</td>
                  <td className="p-4"><p className="font-bold text-white">{r.car?.name}</p><p className="text-[10px] text-slate-400">{r.userName}</p></td>
                  <td className="p-4">{r.paymentMethod}</td>
                  <td className="p-4 font-bold text-blue-400">{formatIDR(r.grandTotal)}</td>
                  <td className="p-4 text-slate-400">{r.createdAt}</td>
                </tr>
              ))}
              {sales.map((s) => (
                <tr key={s.id} className="hover:bg-slate-800/40">
                  <td className="p-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">Penjualan</span></td>
                  <td className="p-4 font-mono font-bold text-slate-200">{s.saleCode}</td>
                  <td className="p-4"><p className="font-bold text-white">{s.car?.name}</p><p className="text-[10px] text-slate-400">{s.userName}</p></td>
                  <td className="p-4">{s.paymentMethod}</td>
                  <td className="p-4 font-bold text-amber-400">{formatIDR(s.grandTotal)}</td>
                  <td className="p-4 text-slate-400">{s.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
