"use client";

import { useCustomerStore } from "@/store/useCustomerStore";
import { formatIDR } from "@/lib/utils";
import { Users, Search, Crown, Award, Phone, Mail } from "lucide-react";
import Image from "next/image";

export default function AdminCustomerPage() {
  const { customers, updateCustomerTier } = useCustomerStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Customer Relationship Management (CRM)</h1>
        <p className="text-xs text-slate-400">Kelola database pelanggan, riwayat transaksi, dan level keanggotaan (Member Tier).</p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Pelanggan</th>
                <th className="p-4">Kontak</th>
                <th className="p-4">Sewa & Beli</th>
                <th className="p-4">Total Belanja</th>
                <th className="p-4">Member Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {customers.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-700 bg-slate-900">
                      <Image src={cust.avatarUrl} alt={cust.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-white">{cust.name}</p>
                      <p className="text-[10px] text-slate-400">{cust.address}</p>
                    </div>
                  </td>
                  <td className="p-4 space-y-0.5">
                    <p className="text-slate-200">{cust.email}</p>
                    <p className="text-slate-400 text-[10px]">{cust.phone}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-blue-400">{cust.totalRentals}x Rental</p>
                    <p className="text-amber-400 text-[10px]">{cust.totalPurchases}x Pembelian Unit</p>
                  </td>
                  <td className="p-4 font-extrabold text-emerald-400">{formatIDR(cust.totalSpent)}</td>
                  <td className="p-4">
                    <select
                      value={cust.memberTier}
                      onChange={(e) => updateCustomerTier(cust.id, e.target.value as any)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 text-xs cursor-pointer"
                    >
                      <option value="Bronze">Bronze</option>
                      <option value="Silver">Silver</option>
                      <option value="Gold">Gold</option>
                      <option value="VIP">VIP Sultan</option>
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
