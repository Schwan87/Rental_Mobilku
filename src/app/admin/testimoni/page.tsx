"use client";

import { useTestimonialStore } from "@/store/useTestimonialStore";
import { MessageSquare, Star, CheckCircle, XCircle, Trash2 } from "lucide-react";
import Image from "next/image";

export default function AdminTestimonialPage() {
  const { testimonials, approveTestimonial, rejectTestimonial, deleteTestimonial } = useTestimonialStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Approval Testimoni Pelanggan</h1>
        <p className="text-xs text-slate-400">Setujui atau tolak ulasan pelanggan sebelum ditampilkan di landing page public.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div key={t.id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-700 bg-slate-900">
                <Image src={t.avatarUrl} alt={t.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-white text-sm truncate">{t.name}</h4>
                <p className="text-xs text-slate-400 truncate">{t.role} • {t.carName}</p>
              </div>
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-xs font-bold">{t.rating}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 italic">"{t.comment}"</p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                t.isApproved ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
              }`}>
                {t.isApproved ? "Approved (Tampil)" : "Pending Review"}
              </span>

              <div className="flex items-center gap-2">
                {!t.isApproved ? (
                  <button
                    onClick={() => approveTestimonial(t.id)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg"
                  >
                    Approve
                  </button>
                ) : (
                  <button
                    onClick={() => rejectTestimonial(t.id)}
                    className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg"
                  >
                    Unapprove
                  </button>
                )}
                <button
                  onClick={() => deleteTestimonial(t.id)}
                  className="p-1.5 rounded-lg bg-slate-800 text-rose-400 hover:bg-slate-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
