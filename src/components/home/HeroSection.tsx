"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Car, DollarSign, ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useCarStore } from "@/store/useCarStore";
import { useRouter as useNextRouter } from "next/navigation";

export default function HeroSection() {
  const router = useNextRouter();
  const { setSearchQuery, setSelectedCategory, setSelectedTransmission } = useCarStore();

  const [localSearch, setLocalSearch] = useState("");
  const [localCategory, setLocalCategory] = useState("All");
  const [localTransmission, setLocalTransmission] = useState("All");
  const [mode, setMode] = useState<"rental" | "buy">("rental");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setSelectedCategory(localCategory);
    setSelectedTransmission(localTransmission);
    router.push("/mobil");
  };

  return (
    <section className="relative min-h-[95vh] flex flex-col items-center justify-center overflow-hidden bg-[#0F172A] pt-8 pb-20">
      {/* Background Video & Transparent Black Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 scale-105 filter blur-[0.5px]"
          poster="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-car-driving-on-a-road-at-night-41584-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-[#0F172A]/40" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#2563EB]/20 rounded-full blur-[160px] pointer-events-none animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center my-auto">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#2563EB]/40 mb-8"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-slate-200 uppercase tracking-widest">
            Platform Dealership & Rental Mobil Luxury #1 Indonesia
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-[#F8FAFC] max-w-5xl mx-auto leading-[1.12]"
        >
          Kemewahan & Kenyamanan Berkendara Tanpa Batas
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-base sm:text-xl text-[#94A3B8] max-w-2xl mx-auto font-normal leading-relaxed"
        >
          Sewa atau miliki armada kendaraan impian Anda dengan jaminan kondisi prima 100%, asuransi all-risk, dan proses approval super cepat.
        </motion.p>

        {/* Call To Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/mobil"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] to-indigo-600 text-white font-bold text-sm shadow-xl shadow-[#2563EB]/30 hover:shadow-[#2563EB]/50 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Car className="w-5 h-5" />
            <span>Rental Mobil Sekarang</span>
          </Link>
          <Link
            href="/mobil?tab=beli"
            className="px-8 py-4 rounded-2xl bg-[#111827]/90 text-slate-200 font-bold text-sm border border-[#334155] hover:bg-[#1F2937] hover:text-white transition-all flex items-center gap-2"
          >
            <DollarSign className="w-5 h-5 text-amber-400" />
            <span>Beli Mobil Luxury</span>
          </Link>
          <Link
            href="/tentang"
            className="px-6 py-4 rounded-2xl text-[#94A3B8] font-semibold text-sm hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>Tentang Kami</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Realtime Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 max-w-4xl mx-auto glass-panel p-4 sm:p-6 rounded-3xl border border-[#334155] shadow-2xl"
        >
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
            <button
              type="button"
              onClick={() => setMode("rental")}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === "rental"
                  ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/30"
                  : "bg-[#111827] text-[#94A3B8] hover:text-white"
              }`}
            >
              Mode Rental Mobil
            </button>
            <button
              type="button"
              onClick={() => setMode("buy")}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                mode === "buy"
                  ? "bg-[#F59E0B] text-slate-950 shadow-md shadow-[#F59E0B]/30"
                  : "bg-[#111827] text-[#94A3B8] hover:text-white"
              }`}
            >
              Mode Beli Mobil OTR
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2 relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Cari kata kunci (cth: Alphard, BMW, EV)..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#111827] border border-[#334155] rounded-2xl text-sm text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <select
                value={localCategory}
                onChange={(e) => setLocalCategory(e.target.value)}
                className="w-full px-3.5 py-3 bg-[#111827] border border-[#334155] rounded-2xl text-sm text-[#F8FAFC] focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="All">Semua Kategori</option>
                <option value="Luxury">Luxury MPV</option>
                <option value="SUV">SUV Offroad</option>
                <option value="Sedan">Sedan Premium</option>
                <option value="Sport">Sport Coupe</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full h-full min-h-[46px] py-3 px-4 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-lg shadow-[#2563EB]/30 transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Cari Sekarang</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 cursor-pointer"
      >
        <span className="text-[10px] uppercase font-bold text-[#94A3B8] tracking-widest">Scroll Kebawah</span>
        <ChevronDown className="w-4 h-4 text-[#2563EB]" />
      </motion.div>
    </section>
  );
}
