"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCarStore } from "@/store/useCarStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import BookingModal from "@/components/cars/BookingModal";
import PurchaseModal from "@/components/cars/PurchaseModal";
import { formatIDR, calculateDaysBetween } from "@/lib/utils";
import {
  Calendar,
  Gauge,
  Fuel,
  Users,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  ArrowLeft,
  Sparkles,
  Maximize2,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CarDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { getCarById } = useCarStore();
  const { settings } = useSettingsStore();

  const car = getCarById(resolvedParams.id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  // Quick date calculator state
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [calcStart, setCalcStart] = useState(today);
  const [calcEnd, setCalcEnd] = useState(tomorrow);

  if (!car) {
    return (
      <div className="py-20 text-center text-white space-y-4">
        <h2 className="text-2xl font-bold">Armada Mobil Tidak Ditemukan</h2>
        <Link href="/mobil" className="px-4 py-2 bg-blue-600 rounded-lg text-xs font-bold">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const calcDays = calculateDaysBetween(calcStart, calcEnd);
  const calcSubtotal = calcDays * car.rentPricePerDay;
  const calcTax = Math.round(calcSubtotal * 0.11);
  const calcTotal = calcSubtotal + calcTax + 1000000; // includes 1M deposit

  const whatsappMessage = encodeURIComponent(
    `Halo Admin ${settings.name}, saya berminat dengan unit ${car.name} (${car.year}). Apakah unit masih tersedia untuk sewa/beli?`
  );

  return (
    <div className="py-12 bg-slate-950 min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Back Button */}
        <div>
          <Link
            href="/mobil"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Mobil</span>
          </Link>
        </div>

        {/* Top Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {car.brand} • {car.category}
              </span>
              <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                car.status === "Ready"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : car.status === "Dirental"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
              }`}>
                Status: {car.status}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">{car.name}</h1>
            <p className="text-slate-400 text-xs mt-1 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>Lokasi Unit: {car.location}</span>
            </p>
          </div>

          {/* Pricing Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-900/90 px-4 py-2.5 rounded-2xl border border-slate-800 text-right">
              <span className="text-[11px] text-slate-400 block">Sewa Per Hari</span>
              <span className="text-xl font-extrabold text-blue-400">{formatIDR(car.rentPricePerDay)}</span>
            </div>
            <div className="bg-slate-900/90 px-4 py-2.5 rounded-2xl border border-slate-800 text-right">
              <span className="text-[11px] text-slate-400 block">Harga Jual OTR</span>
              <span className="text-xl font-extrabold text-amber-400">{formatIDR(car.buyPrice)}</span>
            </div>
          </div>
        </div>

        {/* Gallery & Quick Calculator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Image Gallery Left */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative h-80 sm:h-[450px] w-full rounded-3xl overflow-hidden border border-slate-800 glass-panel group">
              <Image
                src={car.images[activeImageIndex] || car.images[0]}
                alt={car.name}
                fill
                className="object-cover"
                priority
              />
              <button
                onClick={() => setIsZoomed(true)}
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-950/70 text-slate-200 hover:text-white backdrop-blur-md border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Switcher */}
            {car.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {car.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIndex === idx ? "border-blue-500 scale-105" : "border-slate-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Booking Date Range Calculator Panel Right */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Kalkulator Estimasi Sewa</span>
              <h3 className="text-xl font-bold text-white mt-0.5">Hitung Total Biaya Rental</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Mulai Tanggal</label>
                <input
                  type="date"
                  min={today}
                  value={calcStart}
                  onChange={(e) => setCalcStart(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Sampai Tanggal</label>
                <input
                  type="date"
                  min={calcStart}
                  value={calcEnd}
                  onChange={(e) => setCalcEnd(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Durasi Hari:</span>
                <span className="font-bold text-slate-200">{calcDays} Hari</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({calcDays} x {formatIDR(car.rentPricePerDay)}):</span>
                <span>{formatIDR(calcSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>PPN 11%:</span>
                <span>{formatIDR(calcTax)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Deposit Jaminan:</span>
                <span>Rp 1.000.000</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                <span>Estimasi Total:</span>
                <span className="text-blue-400">{formatIDR(calcTotal)}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => setShowBookingModal(true)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Rental Sekarang</span>
              </button>

              <button
                onClick={() => setShowPurchaseModal(true)}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Beli Unit Ini (Cash/Kredit)</span>
              </button>

              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-500/10 text-emerald-400 font-semibold text-xs border border-emerald-500/20 hover:bg-emerald-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Tanya Sales via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Specifications & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          <div className="lg:col-span-7 space-y-8">
            {/* Description */}
            <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-3">
              <h3 className="text-xl font-bold text-white">Deskripsi Lengkap</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{car.description}</p>
            </div>

            {/* Features */}
            <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-xl font-bold text-white">Fitur & Kelengkapan Utama</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {car.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Specs Table Right */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Spesifikasi Teknis</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Tahun Pembuatan</span>
                <span className="font-bold text-white">{car.year}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Transmisi</span>
                <span className="font-bold text-white">{car.transmission}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Jenis Bahan Bakar</span>
                <span className="font-bold text-white">{car.fuel}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Kapasitas Tempat Duduk</span>
                <span className="font-bold text-white">{car.seats} Kursi</span>
              </div>
              {car.specs.engine && (
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Tipe Mesin</span>
                  <span className="font-bold text-white">{car.specs.engine}</span>
                </div>
              )}
              {car.specs.horsePower && (
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Tenaga (Horsepower)</span>
                  <span className="font-bold text-white">{car.specs.horsePower}</span>
                </div>
              )}
              {car.specs.topSpeed && (
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Kecepatan Maksimum</span>
                  <span className="font-bold text-white">{car.specs.topSpeed}</span>
                </div>
              )}
              {car.specs.mileage && (
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Efisiensi / Jangkauan</span>
                  <span className="font-bold text-white">{car.specs.mileage}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image
              src={car.images[activeImageIndex] || car.images[0]}
              alt={car.name}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Booking & Purchase Modals */}
      {showBookingModal && (
        <BookingModal car={car} onClose={() => setShowBookingModal(false)} />
      )}

      {showPurchaseModal && (
        <PurchaseModal car={car} onClose={() => setShowPurchaseModal(false)} />
      )}
    </div>
  );
}
