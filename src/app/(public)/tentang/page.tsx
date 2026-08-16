"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import { ShieldCheck, Award, Users, Car, MapPin, CheckCircle } from "lucide-react";

export default function TentangPage() {
  const { settings } = useSettingsStore();

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Tentang Perusahaan</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            {settings.name.split(" ")[0]} <span className="gold-gradient-text">{settings.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Pusat penyediaan armada kendaraan kelas atas dan penjualan unit baru/bekas tersertifikasi sejak tahun 2014 di Indonesia.
          </p>
        </div>

        {/* Company Vision & Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-4">
            <h2 className="text-2xl font-bold text-white">Visi & Komitmen Utama</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Kami berdiri dengan satu tujuan utama: memberikan akses kemudahan, kenyamanan, dan prestise bagi setiap pelanggan yang membutuhkan armada transportasi premium di Jabodetabek maupun kota-kota besar di Indonesia.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Seluruh armada kami melewati 150+ titik inspeksi ketat oleh teknisi berpengalaman dan terdaftar dalam sistem proteksi asuransi komprehensif.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <Car className="w-8 h-8 text-blue-400 mx-auto" />
              <h3 className="text-3xl font-extrabold text-white">500+</h3>
              <p className="text-xs text-slate-400">Armada Mobil Premium</p>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <Users className="w-8 h-8 text-emerald-400 mx-auto" />
              <h3 className="text-3xl font-extrabold text-white">3.000+</h3>
              <p className="text-xs text-slate-400">Pelanggan Terlayani</p>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <Award className="w-8 h-8 text-amber-400 mx-auto" />
              <h3 className="text-3xl font-extrabold text-white">12 Thn</h3>
              <p className="text-xs text-slate-400">Pengalaman Operasional</p>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-slate-800 text-center space-y-2">
              <ShieldCheck className="w-8 h-8 text-purple-400 mx-auto" />
              <h3 className="text-3xl font-extrabold text-white">100%</h3>
              <p className="text-xs text-slate-400">Proteksi Asuransi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
