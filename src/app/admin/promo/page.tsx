"use client";

import { useState } from "react";
import { usePromoStore } from "@/store/usePromoStore";
import { formatIDR } from "@/lib/utils";
import { Ticket, Plus, Trash2, CheckCircle2, XCircle } from "lucide-react";

export default function AdminPromoPage() {
  const { promos, addPromo, togglePromo, deletePromo } = usePromoStore();
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [value, setValue] = useState(10);
  const [validUntil, setValidUntil] = useState("2026-12-31");

  const handleCreatePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !title) return;

    addPromo({
      code: code.toUpperCase(),
      title,
      discountType: "Percentage",
      value,
      validUntil,
      isActive: true,
      bannerUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    });

    setCode("");
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Kelola Promo & Kode Voucher</h1>
        <p className="text-xs text-slate-400">Atur diskon potongan harga, cashback, dan tanggal berlaku promo.</p>
      </div>

      {/* Add Form */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h3 className="font-bold text-white mb-4 text-sm flex items-center gap-2">
          <Ticket className="w-4 h-4 text-amber-400" />
          <span>Buat Kode Promo Baru</span>
        </h3>

        <form onSubmit={handleCreatePromo} className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          <input
            type="text"
            placeholder="Kode Voucher (cth: GENTA20)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono uppercase"
            required
          />
          <input
            type="text"
            placeholder="Judul Promo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            required
          />
          <input
            type="number"
            placeholder="Nilai Diskon (%)"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            required
          />
          <input
            type="date"
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            required
          />
          <button
            type="submit"
            className="py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Promo</span>
          </button>
        </form>
      </div>

      {/* Promo List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {promos.map((p) => (
          <div key={p.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-xl font-extrabold font-mono text-amber-400">{p.code}</span>
              <button
                onClick={() => togglePromo(p.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                  p.isActive ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"
                }`}
              >
                {p.isActive ? "Aktif" : "Non-Aktif"}
              </button>
            </div>
            <p className="font-bold text-white text-sm">{p.title}</p>
            <p className="text-xs text-slate-400">Diskon: <span className="text-blue-400 font-bold">{p.value}%</span> • Dipakai {p.usageCount} kali</p>
            <p className="text-[11px] text-slate-500">Berlaku s/d {p.validUntil}</p>
            <button
              onClick={() => deletePromo(p.id)}
              className="w-full py-1.5 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-semibold hover:bg-rose-500/20"
            >
              Hapus Promo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
