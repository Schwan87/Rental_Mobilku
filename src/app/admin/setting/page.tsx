"use client";

import { useState, useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import { Settings, Save, Building, CreditCard, Search, Globe, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useSettingsStore();

  const [name, setName] = useState(settings.name);
  const [tagline, setTagline] = useState(settings.tagline);
  const [email, setEmail] = useState(settings.email);
  const [phone, setPhone] = useState(settings.phone);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [address, setAddress] = useState(settings.address);
  const [operatingHours, setOperatingHours] = useState(settings.operatingHours);
  const [seoTitle, setSeoTitle] = useState(settings.seoTitle);
  const [seoDescription, setSeoDescription] = useState(settings.seoDescription);
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState(settings.googleAnalyticsId);

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sync state when settings change in store
  useEffect(() => {
    setName(settings.name);
    setTagline(settings.tagline);
    setEmail(settings.email);
    setPhone(settings.phone);
    setWhatsapp(settings.whatsapp);
    setAddress(settings.address);
    setOperatingHours(settings.operatingHours);
    setSeoTitle(settings.seoTitle);
    setSeoDescription(settings.seoDescription);
    setGoogleAnalyticsId(settings.googleAnalyticsId);
  }, [settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      name,
      tagline,
      email,
      phone,
      whatsapp,
      address,
      operatingHours,
      seoTitle,
      seoDescription,
      googleAnalyticsId,
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Pengaturan Sistem & SEO Meta</h1>
        <p className="text-xs text-slate-400">Atur profil perusahaan, whatsapp CS, alamat showroom, dan meta data SEO Google.</p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 shadow-lg animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Pengaturan perusahaan berhasil disimpan dan langsung diperbarui di seluruh website!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Company Profile */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
            <Building className="w-4 h-4 text-blue-400" />
            <span>Profil Perusahaan</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Nama Perusahaan / Website</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Tagline Slogan</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Resmi</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Telepon Office</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
                required
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">WhatsApp Center</label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold text-emerald-400"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Alamat Showroom Utama</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Jam Operasional Showroom</label>
            <input
              type="text"
              value={operatingHours}
              onChange={(e) => setOperatingHours(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
              required
            />
          </div>
        </div>

        {/* SEO & Analytics */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>SEO Meta & Analytics</span>
          </h3>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">SEO Title Tag</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">SEO Meta Description</label>
            <textarea
              rows={3}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Google Analytics Tracking ID</label>
            <input
              type="text"
              value={googleAnalyticsId}
              onChange={(e) => setGoogleAnalyticsId(e.target.value)}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white font-mono"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Perubahan Pengaturan</span>
        </button>
      </form>
    </div>
  );
}
