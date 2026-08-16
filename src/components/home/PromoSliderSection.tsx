"use client";

import { useState } from "react";
import Image from "next/image";
import { usePromoStore } from "@/store/usePromoStore";
import { formatIDR } from "@/lib/utils";
import { Tag, Ticket, Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PromoSliderSection() {
  const { promos } = usePromoStore();
  const activePromos = promos.filter((p) => p.isActive);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!activePromos.length) return null;

  const currentPromo = activePromos[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activePromos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activePromos.length) % activePromos.length);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-20 bg-slate-900/60 relative overflow-hidden border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Penawaran Spesial Terbatas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tracking-tight">
              Slider <span className="gold-gradient-text">Promo & Voucher</span> Diskon
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-slate-400 font-mono px-2">
              {currentIndex + 1} / {activePromos.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Promo Card Visual */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPromo.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-3xl overflow-hidden border border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
          >
            {/* Banner Image Left */}
            <div className="lg:col-span-5 relative h-64 lg:h-auto min-h-[260px] bg-slate-950">
              <Image
                src={currentPromo.bannerUrl || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"}
                alt={currentPromo.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/90" />
            </div>

            {/* Promo Content Right */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 inline-flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {currentPromo.discountType === "Percentage" ? `Diskon ${currentPromo.value}%` : currentPromo.discountType === "Fixed" ? `Potongan ${formatIDR(currentPromo.value)}` : "Voucher Cashback"}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4">
                  {currentPromo.title}
                </h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                  Gunakan voucher ini pada checkout sewa atau pembelian unit. Berlaku hingga <span className="text-blue-400 font-semibold">{currentPromo.validUntil}</span>.
                </p>
              </div>

              {/* Code Box & Copy CTA */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
                <div className="flex-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-widest block">Kode Promo Voucher</span>
                  <span className="text-2xl font-extrabold text-amber-400 tracking-wider font-mono">{currentPromo.code}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(currentPromo.code)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-90 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                >
                  {copiedCode === currentPromo.code ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Berhasil Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Ticket className="w-4 h-4" />
                      <span>Salin Kode Promo</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
