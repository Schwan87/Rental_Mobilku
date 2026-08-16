"use client";

import { useState } from "react";
import Image from "next/image";
import { useTestimonialStore } from "@/store/useTestimonialStore";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialSection() {
  const { testimonials } = useTestimonialStore();
  const approvedTestis = testimonials.filter((t) => t.isApproved);
  const [index, setIndex] = useState(0);

  if (!approvedTestis.length) return null;

  const current = approvedTestis[index];

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Pengalaman Pelanggan</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tracking-tight">
            Apa Kata <span className="gold-gradient-text">Klien VVIP</span> Kami?
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Kepercayaan dan kepuasan pelanggan adalah prioritas utama seluruh layanan kami.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 sm:p-12 rounded-3xl border border-slate-800 relative text-center shadow-2xl"
            >
              <Quote className="w-12 h-12 text-blue-500/20 mx-auto mb-4" />

              {/* Star Ratings */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-lg sm:text-2xl text-slate-200 font-medium italic leading-relaxed max-w-3xl mx-auto">
                "{current.comment}"
              </p>

              {/* Avatar & User Details */}
              <div className="mt-8 flex flex-col items-center justify-center">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-500 shadow-md">
                  <Image
                    src={current.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                    alt={current.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-base font-bold text-white mt-3 flex items-center gap-1.5">
                  {current.name}
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </h4>
                <p className="text-xs text-slate-400">{current.role} • Sewa <span className="text-blue-400 font-semibold">{current.carName}</span></p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setIndex((prev) => (prev - 1 + approvedTestis.length) % approvedTestis.length)}
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-slate-400">
              {index + 1} / {approvedTestis.length}
            </span>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % approvedTestis.length)}
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
