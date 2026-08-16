"use client";

import { useState } from "react";
import { useSaleStore } from "@/store/useSaleStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { Sale } from "@/types";
import { formatIDR } from "@/lib/utils";
import { DollarSign, Printer, Search, FileText, CheckCircle2, X } from "lucide-react";

export default function AdminSalesPage() {
  const { sales, updateSaleStatus, updatePaymentStatus } = useSaleStore();
  const { settings } = useSettingsStore();
  const [search, setSearch] = useState("");
  const [selectedInvoiceSale, setSelectedInvoiceSale] = useState<Sale | null>(null);

  const filteredSales = sales.filter(
    (s) =>
      s.saleCode.toLowerCase().includes(search.toLowerCase()) ||
      s.userName.toLowerCase().includes(search.toLowerCase()) ||
      s.car?.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Kelola Transaksi Penjualan Unit</h1>
        <p className="text-xs text-slate-400">Pantau transaksi SPK jual beli mobil, pelunasan DP, dan cetak invoice resmi.</p>
      </div>

      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari kode SPK, pembeli, atau mobil..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
          />
        </div>
        <span className="text-xs text-slate-400 font-mono">Total Transaksi: {filteredSales.length}</span>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Kode SPK</th>
                <th className="p-4">Mobil & Pembeli</th>
                <th className="p-4">Skema</th>
                <th className="p-4">Total OTR</th>
                <th className="p-4">DP / Tenor</th>
                <th className="p-4">Status Pembayaran</th>
                <th className="p-4 text-right">Invoice & PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-amber-400">{sale.saleCode}</td>
                  <td className="p-4">
                    <p className="font-bold text-white">{sale.car?.name}</p>
                    <p className="text-[10px] text-slate-400">{sale.userName} ({sale.userPhone})</p>
                  </td>
                  <td className="p-4 font-bold text-slate-200">{sale.purchaseType}</td>
                  <td className="p-4 font-bold text-emerald-400">{formatIDR(sale.grandTotal)}</td>
                  <td className="p-4">
                    {sale.purchaseType === "Kredit" ? (
                      <p className="text-[11px] text-slate-300">DP {formatIDR(sale.downPayment)} ({sale.tenorMonths}x Bln)</p>
                    ) : (
                      <p className="text-[11px] text-slate-400">Pelunasan Lunas</p>
                    )}
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                      {sale.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedInvoiceSale(sale)}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] flex items-center gap-1.5 ml-auto shadow-md"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Cetak Invoice</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      {selectedInvoiceSale && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 p-8 rounded-2xl border border-slate-700 space-y-6 text-slate-100">
            <button
              onClick={() => setSelectedInvoiceSale(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Printable Area */}
            <div id="printable-invoice" className="space-y-6">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{settings.name}</h2>
                  <p className="text-xs text-slate-400">{settings.address}</p>
                  <p className="text-xs text-slate-400">WA: {settings.whatsapp}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">INVOICE PENJUALAN</span>
                  <span className="text-lg font-mono font-bold text-white">{selectedInvoiceSale.saleCode}</span>
                  <p className="text-xs text-slate-400">Tanggal: {selectedInvoiceSale.createdAt}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block font-semibold">Diberikan Kepada (Pembeli):</span>
                  <p className="font-bold text-white">{selectedInvoiceSale.userName}</p>
                  <p className="text-slate-300">{selectedInvoiceSale.userEmail}</p>
                  <p className="text-slate-300">{selectedInvoiceSale.userPhone}</p>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Detail Pembayaran:</span>
                  <p className="text-slate-300">Metode: {selectedInvoiceSale.paymentMethod}</p>
                  <p className="text-slate-300">Skema: {selectedInvoiceSale.purchaseType}</p>
                  <p className="text-emerald-400 font-bold">Status: {selectedInvoiceSale.paymentStatus}</p>
                </div>
              </div>

              <table className="w-full text-left text-xs border border-slate-800">
                <thead className="bg-slate-950 text-slate-400">
                  <tr>
                    <th className="p-3">Deskripsi Unit</th>
                    <th className="p-3 text-right">Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-800">
                    <td className="p-3">
                      <p className="font-bold text-white">{selectedInvoiceSale.car?.name}</p>
                      <p className="text-[10px] text-slate-400">{selectedInvoiceSale.car?.brand} • {selectedInvoiceSale.car?.year}</p>
                    </td>
                    <td className="p-3 text-right font-bold text-white">{formatIDR(selectedInvoiceSale.grandTotal)}</td>
                  </tr>
                </tbody>
              </table>

              <div className="flex justify-between items-center pt-4 border-t border-slate-800 text-xs">
                <p className="text-slate-500 italic">Terima kasih atas kepercayaan Anda membeli armada di {settings.name}.</p>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Document</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
