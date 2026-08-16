"use client";

import { useState } from "react";
import { useCarStore } from "@/store/useCarStore";
import CarCard from "@/components/cars/CarCard";
import BookingModal from "@/components/cars/BookingModal";
import PurchaseModal from "@/components/cars/PurchaseModal";
import { Car } from "@/types";
import { formatIDR } from "@/lib/utils";
import { Search, Filter, RotateCcw, SlidersHorizontal, ArrowUpDown, CarFront } from "lucide-react";

export default function MobilCatalogPage() {
  const {
    cars,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    selectedFuel,
    setSelectedFuel,
    selectedTransmission,
    setSelectedTransmission,
    sortBy,
    setSortBy,
    resetFilters,
  } = useCarStore();

  const [selectedRentalCar, setSelectedRentalCar] = useState<Car | null>(null);
  const [selectedBuyCar, setSelectedBuyCar] = useState<Car | null>(null);

  const [filterMode, setFilterMode] = useState<"All" | "Rental" | "Dijual">("All");
  const [maxRentPrice, setMaxRentPrice] = useState(15000000);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter cars logic
  let filteredCars = cars.filter((car) => {
    // Search Query
    if (
      searchQuery &&
      !car.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !car.brand.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    // Category
    if (selectedCategory !== "All" && car.category !== selectedCategory) return false;
    // Brand
    if (selectedBrand !== "All" && car.brand !== selectedBrand) return false;
    // Fuel
    if (selectedFuel !== "All" && car.fuel !== selectedFuel) return false;
    // Transmission
    if (selectedTransmission !== "All" && car.transmission !== selectedTransmission) return false;
    // Price Range
    if (car.rentPricePerDay > maxRentPrice) return false;

    return true;
  });

  // Sorting
  filteredCars = [...filteredCars].sort((a, b) => {
    if (sortBy === "termurah") return a.rentPricePerDay - b.rentPricePerDay;
    if (sortBy === "termahal") return b.rentPricePerDay - a.rentPricePerDay;
    if (sortBy === "terlaris") return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); // Terbaru
  });

  // Pagination
  const totalPages = Math.ceil(filteredCars.length / itemsPerPage) || 1;
  const paginatedCars = filteredCars.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="py-12 bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Katalog Armada Complete</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-1 tracking-tight">
            Daftar Mobil <span className="gold-gradient-text">Rental & Dijual</span>
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Temukan kendaraan impian Anda dengan filter spesifikasi lengkap dan harga transparan.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter Panel */}
          <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-slate-800 space-y-6 h-fit sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-bold text-white flex items-center gap-2 text-base">
                <Filter className="w-4 h-4 text-blue-400" />
                <span>Filter Pencarian</span>
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Kata Kunci</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Nama atau merek..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Merek Mobil</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="All">Semua Merek</option>
                <option value="Toyota">Toyota</option>
                <option value="BMW">BMW</option>
                <option value="Mercedes-Benz">Mercedes-Benz</option>
                <option value="Hyundai">Hyundai</option>
                <option value="Honda">Honda</option>
                <option value="Mitsubishi">Mitsubishi</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Jenis / Kategori</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="All">Semua Kategori</option>
                <option value="Luxury">Luxury</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Sport">Sport</option>
                <option value="MPV">MPV</option>
              </select>
            </div>

            {/* Fuel Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Bahan Bakar (BBM)</label>
              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="All">Semua BBM</option>
                <option value="Bensin">Bensin</option>
                <option value="Diesel">Diesel</option>
                <option value="Listrik (EV)">Listrik (EV)</option>
              </select>
            </div>

            {/* Transmission Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Transmisi</label>
              <select
                value={selectedTransmission}
                onChange={(e) => setSelectedTransmission(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="All">Semua Transmisi</option>
                <option value="Otomatis">Otomatis</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            {/* Price Max Slider */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-300">Max Rent / Hari</span>
                <span className="text-blue-400 font-bold">{formatIDR(maxRentPrice)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={15000000}
                step={500000}
                value={maxRentPrice}
                onChange={(e) => setMaxRentPrice(Number(e.target.value))}
                className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Main Car Cards Grid Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Top Toolbar (Found Count & Sorting) */}
            <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-300">
                Menampilkan <span className="text-blue-400 font-bold">{filteredCars.length}</span> armada mobil ditemukan
              </span>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400">Urutkan:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="terbaru">Terbaru</option>
                  <option value="termurah">Harga Termurah</option>
                  <option value="termahal">Harga Tertinggi</option>
                  <option value="terlaris">Terlaris</option>
                </select>
              </div>
            </div>

            {/* Grid Cards */}
            {paginatedCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    onRentalClick={(c) => setSelectedRentalCar(c)}
                    onBuyClick={(c) => setSelectedBuyCar(c)}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-3">
                <CarFront className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-lg font-bold text-white">Mobil Tidak Ditemukan</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Cobalah untuk me-reset filter atau menggunakan kata kunci pencarian yang lebih umum.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors"
                >
                  Reset Semua Filter
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors"
                >
                  Sebelumnya
                </button>
                <span className="text-xs text-slate-400 font-mono px-3">
                  Halaman {currentPage} dari {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors"
                >
                  Selanjutnya
                </button>
              </div>
            )}
          </div>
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
    </div>
  );
}
