"use client";

import { Tag, ShieldCheck, Headphones, Zap, FileCheck2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyUsSection() {
  const features = [
    {
      icon: Tag,
      title: "Harga Terbaik & Transparan",
      description: "Tanpa biaya tersembunyi. Dapatkan tarif kompetitif serta potongan diskon khusus promo harian.",
    },
    {
      icon: Sparkles,
      title: "Mobil Berkualitas 100% Prima",
      description: "Seluruh armada rutin servis berkala di bengkel resmi APM, selalu bersih, wangi, dan layak jalan.",
    },
    {
      icon: ShieldCheck,
      title: "Perlindungan Asuransi All-Risk",
      description: "Perjalanan tenang tanpa rasa cemas berkat jaminan perlindungan asuransi komprehensif 24 jam.",
    },
    {
      icon: Headphones,
      title: "Customer Service 24 Jam Nonstop",
      description: "Tim bantuan darurat dan reservasi kami siap melayani Anda kapanpun via Telepon & WhatsApp.",
    },
    {
      icon: FileCheck2,
      title: "Rental Mudah & Tanpa Ribet",
      description: "Cukup upload identitas KTP & SIM via website, persetujuan cepat kurang dari 15 menit.",
    },
    {
      icon: Zap,
      title: "Proses Cepat & Antar Unit Gratis",
      description: "Unit dikirim tepat waktu langsung ke bandara, hotel, kantor, atau rumah Anda di area Jabodetabek.",
    },
  ];

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Keunggulan Layanan Kami</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 tracking-tight">
            Mengapa Memilih <span className="gold-gradient-text">Genta Premium Auto</span>?
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Kami berkomitmen memberikan standar pelayanan terbaik kelas atas untuk setiap kebutuhan sewa dan kepemilikan mobil Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card p-8 rounded-2xl border border-slate-800 hover:border-blue-500/40 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-md">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mt-6 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
