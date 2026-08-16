"use client";

import { useState } from "react";
import Link from "next/link";
import { useCarStore } from "@/store/useCarStore";
import CarCard from "@/components/cars/CarCard";
import BookingModal from "@/components/cars/BookingModal";
import PurchaseModal from "@/components/cars/PurchaseModal";
import { Car } from "@/types";
import { ArrowRight, Sparkles } from "lucide-react";

export default function FeaturedCarsSection() {
  const { cars } = useCarStore();
  const popularCars = cars.filter((c) => c.isPopular).slice(0, 6);

  const [selectedRentalCar, setSelectedRentalCar] = useState<Car | null>(null);
  const [selectedBuyCar, setSelectedBuyCar] = useState<Car | null>(null);

  return (
    <section className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Armada Terfavorit</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Koleksi Mobil <span className="gold-gradient-text">Terpopuler</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Pilihan teratas pelanggan kami untuk sewa harian/bulanan maupun pembelian unit luxury siap pakai.
            </p>
          </div>

          <Link
            href="/mobil"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group"
          >
            <span>Lihat Semua {cars.length} Mobil</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onRentalClick={(c) => setSelectedRentalCar(c)}
              onBuyClick={(c) => setSelectedBuyCar(c)}
            />
          ))}
        </div>
      </div>

      {/* Booking & Purchase Modals */}
      {selectedRentalCar && (
        <BookingModal
          car={selectedRentalCar}
          onClose={() => setSelectedRentalCar(null)}
        />
      )}

      {selectedBuyCar && (
        <PurchaseModal
          car={selectedBuyCar}
          onClose={() => setSelectedBuyCar(null)}
        />
      )}
    </section>
  );
}
