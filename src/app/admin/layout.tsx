"use client";

import AdminSidebar from "@/components/layout/AdminSidebar";
import AdminHeader from "@/components/layout/AdminHeader";
import { useAuthStore } from "@/store/useAuthStore";
import Link from "next/link";
import { ShieldAlert, Lock } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="glass-panel p-8 rounded-3xl max-w-md w-full text-center space-y-4 border border-rose-500/30">
          <Lock className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-2xl font-bold">Akses Dibatasi</h2>
          <p className="text-sm text-slate-400">Anda harus login terlebih dahulu untuk mengakses Dashboard Admin CMS.</p>
          <Link href="/auth/login" className="block py-3 bg-blue-600 rounded-xl text-xs font-bold text-white">
            Login Sebagai Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
