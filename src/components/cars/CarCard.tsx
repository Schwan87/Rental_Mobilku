"use client";

import Link from "next/link";
import Image from "next/image";
import { Car as CarType } from "@/types";
import { formatIDR } from "@/lib/utils";
import { Calendar, Gauge, Fuel, Users, Sparkles, ArrowRight, Star } from "lucide-react";

interface CarCardProps {
  car: CarType;
  onRentalClick?: (car: CarType) => void;
  onBuyClick?: (car: CarType) => void;
}

export default function CarCard({ car, onRentalClick, onBuyClick }: CarCardProps) {
  // Simulated rating per car
  const rating = (4.8 + (car.name.length % 3) * 0.1).toFixed(1);

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-[#334155] flex flex-col justify-between group transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-2xl hover:shadow-[#2563EB]/20 hover:-translate-y-1">
      <div>
        {/* Car Image Container */}
        <div className="relative h-56 w-full overflow-hidden bg-[#111827]">
          <Image
            src={car.images[0] || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80"}
            alt={car.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {car.promoTag && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#F59E0B] text-slate-950 shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {car.promoTag}
              </span>
            )}
            {car.isPopular && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#2563EB] text-white shadow-md">
                Terlaris
              </span>
            )}
          </div>

          {/* Status & Rating */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-700 text-amber-400 text-[11px] font-bold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{rating}</span>
            </div>

            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
              car.status === "Ready"
                ? "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30"
                : car.status === "Dirental"
                ? "bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30"
                : "bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30"
            }`}>
              {car.status}
            </span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">{car.brand} • {car.category}</span>
            <span className="text-xs font-medium text-[#94A3B8] flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {car.year}
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#F8FAFC] mt-1.5 group-hover:text-blue-300 transition-colors line-clamp-1">
            {car.name}
          </h3>

          {/* Specs Row */}
          <div className="grid grid-cols-3 gap-2 my-4 pt-3 border-t border-[#334155]/60 text-[#94A3B8] text-xs">
            <div className="flex items-center gap-1.5 bg-[#111827] p-2 rounded-xl">
              <Gauge className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#111827] p-2 rounded-xl">
              <Fuel className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span className="truncate">{car.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#111827] p-2 rounded-xl">
              <Users className="w-4 h-4 text-[#22C55E] shrink-0" />
              <span>{car.seats} Kursi</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="space-y-1.5 bg-[#111827] p-3.5 rounded-2xl border border-[#334155]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">Harga Rental / Hari:</span>
              <span className="text-sm font-extrabold text-[#2563EB]">{formatIDR(car.rentPricePerDay)}</span>
            </div>
            <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#334155]/50">
              <span className="text-[#94A3B8]">Harga Beli Unit OTR:</span>
              <span className="text-xs font-bold text-[#F59E0B]">{formatIDR(car.buyPrice)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 pt-0 grid grid-cols-3 gap-2">
        <Link
          href={`/mobil/${car.id}`}
          className="col-span-1 py-2.5 rounded-xl bg-[#111827] hover:bg-[#334155] text-slate-200 text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1 border border-[#334155]"
        >
          <span>Detail</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <button
          type="button"
          onClick={() => onRentalClick ? onRentalClick(car) : null}
          className="col-span-1 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold text-center transition-colors shadow-md shadow-[#2563EB]/30"
        >
          Rental
        </button>

        <button
          type="button"
          onClick={() => onBuyClick ? onBuyClick(car) : null}
          className="col-span-1 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-slate-950 text-xs font-bold text-center transition-colors shadow-md shadow-[#F59E0B]/30"
        >
          Beli
        </button>
      </div>
    </div>
  );
}
