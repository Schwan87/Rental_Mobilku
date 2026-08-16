"use client";

import { Car, Users, CalendarCheck, SmilePlus } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    {
      icon: Car,
      value: "500+",
      label: "Armada Mobil Ready",
      description: "Pilihan sedan, SUV, MPV & luxury car terawat",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Users,
      value: "3.000+",
      label: "Pelanggan Puas",
      description: "Pebisnis, ekspatriat, pejabat & perorangan",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: CalendarCheck,
      value: "12 Tahun",
      label: "Pengalaman Industri",
      description: "Reputasi pelayanan nomor satu sejak 2014",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: SmilePlus,
      value: "98%",
      label: "Tingkat Kepuasan",
      description: "Penilaian bintang 5 dari testimonial verified",
      color: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <section className="py-16 bg-slate-900/60 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-slate-800"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </h3>
                <p className="text-base font-semibold text-slate-200 mt-1">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
