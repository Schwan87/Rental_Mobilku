"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, PhoneCall, Menu, X, UserCheck, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/store/useAuthStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();
  const { settings } = useSettingsStore();

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Daftar Mobil", href: "/mobil" },
    { name: "Tentang Kami", href: "/tentang" },
    { name: "Kontak", href: "/kontak" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-indigo-700 flex items-center justify-center shadow-lg shadow-[#2563EB]/25 group-hover:scale-105 transition-transform duration-300">
            <Car className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-heading font-extrabold tracking-tight text-[#F8FAFC] flex items-center gap-1.5">
              {settings.name.split(" ")[0]} <span className="gold-gradient-text">{settings.name.split(" ").slice(1).join(" ")}</span>
            </span>
            <p className="text-[10px] text-[#94A3B8] font-medium tracking-wider uppercase">Luxury Dealership & Rental</p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#111827]/80 p-1.5 rounded-full border border-[#334155]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                isActive(link.href)
                  ? "bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/30 font-bold"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1F2937]/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right CTA & Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />

          <a
            href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold px-3.5 py-2.5 rounded-xl bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30 hover:bg-[#22C55E]/20 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>WA CS 24/7</span>
          </a>

          {isAuthenticated ? (
            <Link
              href="/admin"
              className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg shadow-[#2563EB]/30 transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin CMS</span>
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-[#1F2937] text-slate-200 hover:bg-slate-700 border border-[#334155] transition-all"
            >
              <UserCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Login Admin</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-[#1F2937] text-slate-300 hover:text-white border border-[#334155]"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-b border-[#334155] overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    isActive(link.href)
                      ? "bg-[#2563EB] text-white font-bold"
                      : "text-[#94A3B8] hover:bg-[#1F2937]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-[#334155] flex flex-col gap-2">
                <div className="flex items-center justify-between px-2 pb-2">
                  <span className="text-xs font-semibold text-[#94A3B8]">Tema Tampilan:</span>
                  <ThemeToggle />
                </div>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2563EB] text-white font-bold text-sm"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard Admin CMS</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
