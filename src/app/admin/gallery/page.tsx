"use client";

import { useState } from "react";
import Image from "next/image";
import { INITIAL_GALLERY } from "@/lib/constants";
import { GalleryItem } from "@/types";
import { Image as ImageIcon, Plus, Trash2, Video } from "lucide-react";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80");
  const [category, setCategory] = useState<GalleryItem["category"]>("Showroom");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title,
      mediaType: "image",
      url,
      category,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setItems([newItem, ...items]);
    setTitle("");
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Galeri Showroom & Dokumentasi Video</h1>
        <p className="text-xs text-slate-400">Upload foto showroom, serah terima mobil pelanggan, dan event pameran.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-sm">Tambah Foto / Video Galeri Baru</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <input
            type="text"
            placeholder="Judul / Keterangan Foto"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            required
          />
          <input
            type="text"
            placeholder="URL Gambar / Video"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as any)}
            className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
          >
            <option value="Showroom">Showroom</option>
            <option value="Delivery">Serah Terima</option>
            <option value="Event">Event Pameran</option>
            <option value="Customer">Customer Review</option>
          </select>
          <button
            type="submit"
            className="py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Galeri</span>
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="glass-card rounded-2xl overflow-hidden border border-slate-800 group">
            <div className="relative h-48 w-full bg-slate-950">
              <Image src={item.url} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform" />
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-rose-600 text-white shadow-md hover:bg-rose-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">{item.category}</span>
              <h4 className="font-bold text-white text-sm mt-1">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
