"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  DollarSign,
  Users,
  Ticket,
  MessageSquare,
  Image as ImageIcon,
  FileBarChart,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { settings } = useSettingsStore();

  const menuItems = [
    { name: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Kelola Mobil", href: "/admin/mobil", icon: Car },
    { name: "Transaksi Rental", href: "/admin/rental", icon: CalendarCheck },
    { name: "Transaksi Penjualan", href: "/admin/penjualan", icon: DollarSign },
    { name: "Customer CRM", href: "/admin/customer", icon: Users },
    { name: "Promo & Voucher", href: "/admin/promo", icon: Ticket },
    { name: "Approval Testimoni", href: "/admin/testimoni", icon: MessageSquare },
    { name: "Galeri Showroom", href: "/admin/gallery", icon: ImageIcon },
    { name: "Laporan & Export", href: "/admin/laporan", icon: FileBarChart },
    { name: "Pengaturan Sistem", href: "/admin/setting", icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === "/admin") return pathname === "/admin";
    return pathname.startsWith(path);
  };

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-[#111827] border-r border-[#334155] flex flex-col justify-between shrink-0 h-screen sticky top-0 transition-all duration-300 z-40`}
    >
      {/* Top Header */}
      <div>
        <div className="p-4 border-b border-[#334155] flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white font-bold shrink-0 shadow-md shadow-[#2563EB]/30">
              <Car className="w-5 h-5" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <h2 className="text-sm font-heading font-extrabold text-[#F8FAFC] tracking-tight truncate">
                  CMS <span className="gold-gradient-text">SaaS ERP</span>
                </h2>
                <p className="text-[10px] text-[#94A3B8] font-mono uppercase truncate">{settings.name}</p>
              </div>
            )}
          </Link>

          {/* Collapse Toggle Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-[#1F2937] text-[#94A3B8] hover:text-white border border-[#334155]"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Menu Navigation */}
        <nav className="p-3 space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.name : undefined}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/30 font-bold"
                    : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F2937]"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-white" : "text-[#94A3B8]"}`} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Profile & Logout */}
      <div className="p-3 border-t border-[#334155] bg-[#0F172A]/70 space-y-2">
        {!collapsed && (
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#1F2937] border border-[#334155]">
            <div className="w-8 h-8 rounded-full bg-[#2563EB]/20 text-[#2563EB] font-bold text-xs flex items-center justify-center shrink-0 border border-[#2563EB]/30">
              {user?.name.charAt(0) || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || "Admin"}</p>
              <span className="text-[10px] text-[#F59E0B] font-bold block">Role: {user?.role || "Admin"}</span>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          className="w-full py-2.5 rounded-xl bg-[#1F2937] hover:bg-rose-600/20 hover:text-rose-400 text-[#94A3B8] text-xs font-semibold flex items-center justify-center gap-2 border border-[#334155] transition-all"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Keluar</span>}
        </button>
      </div>
    </aside>
  );
}
