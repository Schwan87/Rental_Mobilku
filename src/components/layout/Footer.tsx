"use client";

import Link from "next/link";
import { Car, MapPin, Phone, Mail, Clock, ShieldCheck, Instagram, Facebook, Youtube } from "lucide-react";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function Footer() {
  const { settings } = useSettingsStore();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-600/30">
                <Car className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {settings.name.split(" ")[0]} <span className="gold-gradient-text">{settings.name.split(" ").slice(1).join(" ")}</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings.tagline}. Layanan sewa & penjualan armada mobil kelas dunia dengan jaminan kondisi prima 100% dan perlindungan asuransi all-risk.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={settings.socialMedia.instagram} target="_blank" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={settings.socialMedia.facebook} target="_blank" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={settings.socialMedia.youtube} target="_blank" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">Navigasi Utama</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/mobil" className="hover:text-blue-400 transition-colors">Daftar Mobil Rental & Dijual</Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-blue-400 transition-colors">Profil Perusahaan & Legality</Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-blue-400 transition-colors">Lokasi Showroom & Kontak CS</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-blue-400 transition-colors">Portal Admin Dashboard (CMS)</Link>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">Syarat & Ketentuan Rental</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories & Brands */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">Kategori Populer</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>Toyota Alphard & Vellfire</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>BMW Coupe & Sedan Series</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>Mercedes-Benz AMG & G-Class</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>Hyundai EV (Listrik Futuristic)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                <span>SUV 7-Seater Family Offroad</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Showroom */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">Showroom & Kontak</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <span>{settings.phone} / {settings.whatsapp}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                <span>{settings.operatingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Partner Icons & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Terproteksi Asuransi All Risk 24/7 & Legalitas Terdaftar</span>
          </div>
          <p className="text-slate-500">
            © {new Date().getFullYear()} {settings.name}. All rights reserved. Built with Next.js 15 & Supabase.
          </p>
        </div>
      </div>
    </footer>
  );
}
