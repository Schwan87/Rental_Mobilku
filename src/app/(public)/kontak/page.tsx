"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function KontakPage() {
  const { settings } = useSettingsStore();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Hubungi Kami</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-1">Lokasi Showroom & Layanan CS</h1>
          <p className="text-slate-400 text-sm mt-2">
            Tim kami siap membantu Anda 24 jam nonstop untuk konsultasi rental, nego pembelian unit, atau pemesanan test drive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details Left */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold text-white">Informasi Kontak</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-white block">Alamat Utama</span>
                  <span className="text-slate-300">{settings.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-white block">Telepon / WhatsApp</span>
                  <span className="text-slate-300">{settings.phone} / {settings.whatsapp}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-white block">Email Resmi</span>
                  <span className="text-slate-300">{settings.email}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-white block">Jam Operasional</span>
                  <span className="text-slate-300">{settings.operatingHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form Right */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-slate-800">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
                <h3 className="text-2xl font-bold text-white">Pesan Anda Berhasil Terkirim!</h3>
                <p className="text-sm text-slate-400">Tim Customer Support kami akan membalas via Email / WA maksimal 1x24 jam.</p>
                <button onClick={() => setSubmitted(false)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold">
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">Kirim Pesan Langsung</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Nomor HP / WA"
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <textarea
                  rows={4}
                  placeholder="Tuliskan pertanyaan atau kebutuhan armada Anda..."
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan Sekarang</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Embed Container */}
        <div className="glass-panel p-4 rounded-3xl border border-slate-800 overflow-hidden">
          <iframe
            src={settings.googleMapsEmbed}
            width="100%"
            height="380"
            style={{ border: 0, borderRadius: "1rem" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
