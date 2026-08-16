"use client";

import Link from "next/link";
import { Bell, Search, Globe, Shield, UserCheck } from "lucide-react";
import { useAuthStore, UserRole } from "@/store/useAuthStore";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function AdminHeader() {
  const { user, loginAs } = useAuthStore();

  return (
    <header className="h-16 bg-[#111827]/90 backdrop-blur-md border-b border-[#334155] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Search Input */}
      <div className="relative w-64 sm:w-80">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="text"
          placeholder="Cari transaksi, armada, customer..."
          className="w-full pl-9 pr-3 py-1.5 bg-[#0F172A] border border-[#334155] rounded-xl text-xs text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        {/* Role Switcher Demo */}
        <div className="hidden sm:flex items-center gap-2 bg-[#0F172A] px-3 py-1.5 rounded-xl border border-[#334155]">
          <Shield className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span className="text-[11px] text-[#94A3B8] font-medium">Role:</span>
          <select
            value={user?.role || "Admin"}
            onChange={(e) => loginAs(e.target.value as UserRole)}
            className="bg-transparent text-xs font-bold text-[#2563EB] focus:outline-none cursor-pointer"
          >
            <option value="Admin" className="bg-[#111827] text-white">Super Admin</option>
            <option value="Staff" className="bg-[#111827] text-white">Staff Marketing</option>
            <option value="Owner" className="bg-[#111827] text-white">Owner / CEO</option>
            <option value="Customer" className="bg-[#111827] text-white">Customer VIP</option>
          </select>
        </div>

        {/* Public Web Button */}
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-[#1F2937] text-slate-200 hover:text-white border border-[#334155] transition-colors"
        >
          <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
          <span className="hidden sm:inline">Lihat Web</span>
        </Link>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl bg-[#1F2937] text-slate-300 hover:text-white border border-[#334155]">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-pulse" />
        </button>
      </div>
    </header>
  );
}
