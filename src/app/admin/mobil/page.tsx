"use client";

import { useState } from "react";
import Image from "next/image";
import { useCarStore } from "@/store/useCarStore";
import { Car, CarCategory, TransmissionType, FuelType, CarStatus } from "@/types";
import { formatIDR } from "@/lib/utils";
import { Plus, Edit, Trash2, Search, X, Image as ImageIcon, Sparkles, Eye } from "lucide-react";

export default function AdminCarsPage() {
  const { cars, addCar, updateCar, deleteCar } = useCarStore();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("Toyota");
  const [category, setCategory] = useState<CarCategory>("Luxury");
  const [year, setYear] = useState(2024);
  const [transmission, setTransmission] = useState<TransmissionType>("Otomatis");
  const [fuel, setFuel] = useState<FuelType>("Bensin");
  const [seats, setSeats] = useState(7);
  const [buyPrice, setBuyPrice] = useState(1000000000);
  const [rentPricePerDay, setRentPricePerDay] = useState(2000000);
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80");
  const [promoTag, setPromoTag] = useState("");
  const [isPopular, setIsPopular] = useState(true);
  const [status, setStatus] = useState<CarStatus>("Ready");
  const [stock, setStock] = useState(3);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Jakarta Selatan");

  const filteredCars = cars.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.brand.toLowerCase().includes(search.toLowerCase())
  );

  const openCreateModal = () => {
    setEditingCar(null);
    setName("");
    setBrand("Toyota");
    setCategory("Luxury");
    setYear(2024);
    setBuyPrice(1000000000);
    setRentPricePerDay(2000000);
    setPromoTag("");
    setDescription("Armada mobil luxury dalam kondisi istimewa.");
    setIsModalOpen(true);
  };

  const openEditModal = (car: Car) => {
    setEditingCar(car);
    setName(car.name);
    setBrand(car.brand);
    setCategory(car.category);
    setYear(car.year);
    setTransmission(car.transmission);
    setFuel(car.fuel);
    setSeats(car.seats);
    setBuyPrice(car.buyPrice);
    setRentPricePerDay(car.rentPricePerDay);
    setImageUrl(car.images[0] || "");
    setPromoTag(car.promoTag || "");
    setIsPopular(car.isPopular);
    setStatus(car.status);
    setStock(car.stock);
    setDescription(car.description);
    setLocation(car.location);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    if (editingCar) {
      updateCar(editingCar.id, {
        name,
        brand,
        category,
        year,
        transmission,
        fuel,
        seats,
        buyPrice,
        rentPricePerDay,
        images: [imageUrl],
        promoTag,
        isPopular,
        status,
        stock,
        description,
        location,
      });
    } else {
      addCar({
        name,
        brand,
        category,
        year,
        transmission,
        fuel,
        seats,
        buyPrice,
        rentPricePerDay,
        images: [imageUrl],
        promoTag,
        isPopular,
        status,
        specs: { engine: "2.0L Turbo", horsePower: "200 HP" },
        features: ["Leather Seats", "Sunroof", "Premium Audio"],
        description,
        location,
        stock,
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Kelola Armada Mobil (CRUD)</h1>
          <p className="text-xs text-slate-400">Tambah, edit, atau hapus armada mobil rental & penjualan.</p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Mobil Baru</span>
        </button>
      </div>

      {/* Toolbar Search */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari armada..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none"
          />
        </div>
        <span className="text-xs text-slate-400 font-mono">Total: {filteredCars.length} Mobil</span>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-4">Mobil</th>
                <th className="p-4">Kategori & Brand</th>
                <th className="p-4">Harga Rental / Hari</th>
                <th className="p-4">Harga Beli OTR</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredCars.map((car) => (
                <tr key={car.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-slate-950 shrink-0 border border-slate-800">
                      <Image src={car.images[0] || ""} alt={car.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-white line-clamp-1">{car.name}</p>
                      <p className="text-[10px] text-slate-400">{car.year} • {car.transmission}</p>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-200">
                    {car.brand} ({car.category})
                  </td>
                  <td className="p-4 font-bold text-blue-400">{formatIDR(car.rentPricePerDay)}</td>
                  <td className="p-4 font-bold text-amber-400">{formatIDR(car.buyPrice)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      car.status === "Ready"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : car.status === "Dirental"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}>
                      {car.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(car)}
                      className="p-1.5 rounded-lg bg-slate-800 text-blue-400 hover:bg-slate-700"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteCar(car.id)}
                      className="p-1.5 rounded-lg bg-slate-800 text-rose-400 hover:bg-slate-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl glass-panel p-6 rounded-2xl border border-slate-700 space-y-4 my-8 text-slate-100">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-bold text-lg text-white">
                {editingCar ? "Edit Mobil" : "Tambah Mobil Baru"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Nama Mobil</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Merek (Brand)</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                  >
                    <option value="Luxury">Luxury</option>
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Sport">Sport</option>
                    <option value="MPV">MPV</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Tahun</label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                  >
                    <option value="Ready">Ready</option>
                    <option value="Dirental">Dirental</option>
                    <option value="Terjual">Terjual</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Harga Rental / Hari (Rp)</label>
                  <input
                    type="number"
                    value={rentPricePerDay}
                    onChange={(e) => setRentPricePerDay(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold text-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Harga Jual OTR (Rp)</label>
                  <input
                    type="number"
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold text-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">URL Foto Utama</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg transition-all"
              >
                {editingCar ? "Simpan Perubahan" : "Tambah Mobil Sekarang"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
