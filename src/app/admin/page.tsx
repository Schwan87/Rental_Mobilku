"use client";

import { useState } from "react";
import Link from "next/link";
import { useCarStore } from "@/store/useCarStore";
import { useRentalStore } from "@/store/useRentalStore";
import { useSaleStore } from "@/store/useSaleStore";
import { useCustomerStore } from "@/store/useCustomerStore";
import { formatIDR } from "@/lib/utils";
import {
  Car,
  CalendarCheck,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  Plus,
  FileText,
  Calendar as CalendarIcon,
  Sparkles,
  PieChart as PieIcon,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export default function AdminDashboardPage() {
  const { cars } = useCarStore();
  const { rentals } = useRentalStore();
  const { sales } = useSaleStore();
  const { customers } = useCustomerStore();

  const [selectedCalendarDate, setSelectedCalendarDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // Metrics Calculations
  const totalCars = cars.length;
  const rentedCars = cars.filter((c) => c.status === "Dirental").length;
  const soldCars = cars.filter((c) => c.status === "Terjual").length;
  const totalRentalsCount = rentals.length;
  const totalRentalRevenue = rentals.reduce((acc, r) => acc + r.grandTotal, 0);
  const totalSalesRevenue = sales.reduce((acc, s) => acc + s.grandTotal, 0);
  const totalCustomers = customers.length;
  const todaysBookings = rentals.filter((r) => r.createdAt === new Date().toISOString().split("T")[0]).length;

  // Monthly Revenue Data (BarChart)
  const monthlyRevenueData = [
    { month: "Jan", rental: 18500000, sales: 1420000000 },
    { month: "Feb", rental: 24000000, sales: 740000000 },
    { month: "Mar", rental: 31000000, sales: 1650000000 },
    { month: "Apr", rental: 29500000, sales: 1220000000 },
    { month: "Mei", rental: 42000000, sales: 2800000000 },
    { month: "Jun", rental: 48000000, sales: 3400000000 },
    { month: "Jul", rental: totalRentalRevenue, sales: totalSalesRevenue },
  ];

  // Booking Trend Data (LineChart)
  const bookingTrendData = [
    { day: "Sen", booking: 12, completed: 10 },
    { day: "Sel", booking: 15, completed: 14 },
    { day: "Rab", booking: 18, completed: 16 },
    { day: "Kam", booking: 22, completed: 20 },
    { day: "Jum", booking: 30, completed: 28 },
    { day: "Sab", booking: 42, completed: 39 },
    { day: "Min", booking: 38, completed: 35 },
  ];

  // Category Distribution (PieChart)
  const categoryCounts = cars.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieColors = ["#2563EB", "#F59E0B", "#22C55E", "#E0E7FF", "#EF4444"];
  const categoryPieData = Object.keys(categoryCounts).map((cat, i) => ({
    name: cat,
    value: categoryCounts[cat],
    color: pieColors[i % pieColors.length],
  }));

  return (
    <div className="space-y-8">
      {/* Top Header & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F8FAFC]">
            Dashboard <span className="gold-gradient-text">SaaS ERP Analytics</span>
          </h1>
          <p className="text-xs text-[#94A3B8] mt-1">
            Ringkasan kualitatif & kuantitatif sewa, penjualan OTR, tren booking, dan status armada.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/mobil"
            className="px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Mobil</span>
          </Link>
          <Link
            href="/admin/promo"
            className="px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Buat Promo</span>
          </Link>
          <Link
            href="/admin/laporan"
            className="px-3.5 py-2 rounded-xl bg-[#1F2937] hover:bg-slate-700 text-slate-200 text-xs font-bold border border-[#334155] flex items-center gap-1.5 transition-all"
          >
            <FileText className="w-4 h-4 text-[#2563EB]" />
            <span>Cetak Laporan</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-[#334155] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#94A3B8]">Total Armada Mobil</span>
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#2563EB] flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold text-[#F8FAFC]">{totalCars} Unit</h3>
          <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
            <span className="text-[#22C55E] font-bold">{rentedCars} Disewa</span>
            <span>•</span>
            <span className="text-[#F59E0B] font-bold">{soldCars} Terjual</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-[#334155] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#94A3B8]">Total Booking Rental</span>
            <div className="w-9 h-9 rounded-xl bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold text-[#F8FAFC]">{totalRentalsCount} Transaksi</h3>
          <p className="text-[11px] text-[#94A3B8]">
            Booking Hari Ini: <span className="text-[#2563EB] font-bold">{todaysBookings} Baru</span>
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-[#334155] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#94A3B8]">Omset Rental</span>
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold text-[#2563EB]">{formatIDR(totalRentalRevenue)}</h3>
          <p className="text-[11px] text-[#22C55E] font-semibold">↑ +18.4% bulan ini</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-[#334155] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#94A3B8]">Omset Penjualan Unit</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold text-[#F59E0B]">{formatIDR(totalSalesRevenue)}</h3>
          <p className="text-[11px] text-[#94A3B8]">Total Customer: <span className="text-white font-bold">{totalCustomers} Member</span></p>
        </div>
      </div>

      {/* Row 2: Revenue Bar Chart & Category Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Bar Chart Left */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-3xl border border-[#334155] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-heading font-extrabold text-white">Revenue Analytics (Recharts Bar)</h3>
              <p className="text-xs text-[#94A3B8]">Perbandingan hasil sewa vs hasil penjualan unit OTR</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-[#2563EB]">
                <span className="w-3 h-3 rounded-full bg-[#2563EB]" /> Rental
              </span>
              <span className="flex items-center gap-1.5 text-[#F59E0B]">
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" /> Penjualan
              </span>
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={10} tickFormatter={(val) => `Rp${val / 1000000}M`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", borderColor: "#334155", borderRadius: "0.75rem" }}
                  formatter={(val: any) => [formatIDR(Number(val)), ""]}
                />
                <Bar dataKey="rental" fill="#2563EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sales" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Pie Chart Right */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-3xl border border-[#334155] space-y-4">
          <div>
            <h3 className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-[#2563EB]" />
              <span>Distribusi Kategori</span>
            </h3>
            <p className="text-xs text-[#94A3B8]">Persentase armada per jenis mobil</p>
          </div>

          <div className="h-56 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", borderColor: "#334155", borderRadius: "0.75rem" }}
                  formatter={(val: any) => [`${val} Unit`, "Armada"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#334155] text-xs">
            {categoryPieData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                <span className="text-[#94A3B8] font-medium truncate">{cat.name}: <strong className="text-white">{cat.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Booking Line Chart & Interactive Calendar Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Line Chart Booking Trend */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-[#334155] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#22C55E]" />
                <span>Tren Pemesanan Mingguan (Recharts Line)</span>
              </h3>
              <p className="text-xs text-[#94A3B8]">Frekuensi booking vs sewa yang selesai disetujui</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookingTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#111827", borderColor: "#334155", borderRadius: "0.75rem" }}
                />
                <Line type="monotone" dataKey="booking" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="completed" stroke="#22C55E" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calendar Widget Right */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-[#334155] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-[#F59E0B]" />
              <span>Jadwal & Kalender</span>
            </h3>
            <span className="text-xs text-[#2563EB] font-bold font-mono">{selectedCalendarDate}</span>
          </div>

          <div className="space-y-3">
            <input
              type="date"
              value={selectedCalendarDate}
              onChange={(e) => setSelectedCalendarDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#0F172A] border border-[#334155] rounded-xl text-xs text-white"
            />

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[#111827] border border-[#334155] flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Serah Terima Alphard (B 1888 VVIP)</p>
                  <p className="text-[10px] text-[#94A3B8]">Customer: Reza Rahadian • 10:00 WIB</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#22C55E]/20 text-[#22C55E]">Ready</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111827] border border-[#334155] flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Pengembalian BMW 430i M Sport</p>
                  <p className="text-[10px] text-[#94A3B8]">Customer: Dian Sastrowardoyo • 15:30 WIB</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#F59E0B]/20 text-[#F59E0B]">Scheduled</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="glass-panel rounded-3xl border border-[#334155] overflow-hidden">
        <div className="p-5 border-b border-[#334155] flex justify-between items-center">
          <h3 className="font-heading font-extrabold text-white text-base">Booking Terbaru Masuk</h3>
          <Link href="/admin/rental" className="text-xs text-[#2563EB] font-bold hover:underline flex items-center gap-1">
            <span>Lihat Seluruh Booking</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#111827] text-[#94A3B8] uppercase font-semibold border-b border-[#334155]">
              <tr>
                <th className="p-4">Kode Booking</th>
                <th className="p-4">Mobil</th>
                <th className="p-4">Penyewa</th>
                <th className="p-4">Durasi</th>
                <th className="p-4">Total Biaya</th>
                <th className="p-4">Status Rental</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#334155]">
              {rentals.slice(0, 5).map((r) => (
                <tr key={r.id} className="hover:bg-[#1F2937]/50">
                  <td className="p-4 font-mono font-bold text-[#2563EB]">{r.bookingCode}</td>
                  <td className="p-4 font-bold text-white">{r.car?.name}</td>
                  <td className="p-4"><p className="font-semibold text-slate-200">{r.userName}</p><p className="text-[10px] text-[#94A3B8]">{r.userPhone}</p></td>
                  <td className="p-4">{r.totalDays} Hari ({r.startDate})</td>
                  <td className="p-4 font-bold text-[#22C55E]">{formatIDR(r.grandTotal)}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#2563EB]/20 text-[#2563EB] border border-[#2563EB]/30">
                      {r.rentalStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
