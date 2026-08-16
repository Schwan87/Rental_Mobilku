"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore, UserRole } from "@/store/useAuthStore";
import { Car, Lock, Mail, ShieldCheck, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginAs } = useAuthStore();
  const [email, setEmail] = useState("admin@gentaauto.com");
  const [password, setPassword] = useState("password123");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs("Admin", email, "Muhamad Genta");
    router.push("/admin");
  };

  const handleQuickRole = (role: UserRole) => {
    loginAs(role);
    router.push("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-slate-800 space-y-6 text-slate-100 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-600/30">
            <Car className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Login Admin CMS & Staff</h1>
          <p className="text-xs text-slate-400">Masuk ke portal manajemen rental dan penjualan mobil.</p>
        </div>

        {/* Quick Role Preset Buttons */}
        <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block text-center">Simulasi Instant Demo Login</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickRole("Admin")}
              className="py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow transition-all"
            >
              Role: Super Admin
            </button>
            <button
              onClick={() => handleQuickRole("Staff")}
              className="py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold transition-all"
            >
              Role: Staff Sales
            </button>
            <button
              onClick={() => handleQuickRole("Owner")}
              className="py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-xs font-bold shadow transition-all"
            >
              Role: Owner / CEO
            </button>
            <button
              onClick={() => handleQuickRole("Customer")}
              className="py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all"
            >
              Role: Customer VIP
            </button>
          </div>
        </div>

        {/* Standard Supabase Auth Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Email Supabase Auth</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Kata Sandi (Password)</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-bold rounded-xl shadow-xl shadow-blue-600/30 text-sm flex items-center justify-center gap-2 transition-all"
          >
            <span>Masuk Portal Admin</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="text-xs text-slate-400 hover:text-white transition-colors">
            ← Kembali ke Website Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
