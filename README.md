# 🚗 Genta Premium Auto - Rental & Penjualan Mobil Luxury Modern

Aplikasi Full-Stack Web Platform untuk **Rental dan Penjualan Mobil** modern yang dilengkapi dengan **Admin Dashboard (CMS/ERP)** komprehensif, dibangun menggunakan **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand**, **Recharts**, dan **Supabase PostgreSQL**.

---

## 🌟 Fitur Utama Website

### 1. Landing Page Premium
- **Hero Section**: Background video mobil berjalan, interactive search bar realtime, dan tombol CTA utama.
- **Statistik Perusahaan**: 500+ Mobil, 3000+ Pelanggan, 12 Tahun Pengalaman, 98% Kepuasan.
- **Kenapa Memilih Kami**: Modern cards untuk Harga Terbaik, Mobil Berkualitas 100%, Asuransi All-Risk, CS 24 Jam, Rental Mudah, dan Proses Cepat.
- **Mobil Populer**: Dynamic cards menampilkan Foto, Nama, Harga Beli, Harga Sewa/Hari, Spesifikasi, Badge Promo/Terlaris, dan tombol aksi (Detail, Rental, Beli).
- **Slider Promo**: Slider voucher promo aktif lengkap dengan tombol salin kode promo.
- **Slider Testimoni**: Testimoni verified dari klien VVIP lengkap dengan rating bintang.
- **FAQ Accordion**: Pertanyaan umum seputar persyaratan sewa dan asuransi.

### 2. Halaman Katalog Mobil (`/mobil`)
- **Filter Komprehensif**: Filter Merek, Kategori/Jenis (SUV, Sedan, MPV, Luxury, Sport), Bahan Bakar (Bensin, Diesel, Hybrid, EV), Transmisi (Manual, Otomatis), serta Slider Rentang Harga.
- **Realtime Search & Sorting**: Pencarian kata kunci instan dan pengurutan (Terbaru, Harga Termurah, Harga Tertinggi, Terlaris).
- **Pagination**: Navigasi halaman yang lancar.

### 3. Detail Mobil & Checkout (`/mobil/[id]`)
- **Galeri Gambar & Zoom Preview**: Tampilan gambar utama resolusi tinggi dengan zoom modal.
- **Spesifikasi & Fitur**: Rincian teknis mesin, horsepower, top speed, mileage, serta fitur interior.
- **Kalkulator Tanggal Sewa Interaktif**: Otomatis menghitung durasi hari, subtotal sewa, PPN 11%, potongan kode promo, jaminan deposit, dan grand total.
- **Modal Booking Rental**: Form data diri, upload KTP & SIM A, pilihan metode pembayaran bank/credit card, dan penerbitan nota/invoice bukti booking.
- **Modal Pembelian Unit (Cash / Kredit)**: Pilihan skema Cash atau Simulasi Kredit (Slider DP 15%-50%, Pilihan Tenor 12-72 bulan, dan perhitungan otomatis angsuran per bulan).

### 4. Admin Dashboard CMS ERP (`/admin`)
- **Protected Layout & Role Simulation**: Proteksi rute dengan role switcher instant (Super Admin, Staff Sales, Owner, Customer).
- **Dashboard Overview**: KPI Metrics Cards & Grafik Pendapatan Bulanan interaktif menggunakan **Recharts**.
- **CRUD Mobil**: Tambah, edit, hapus armada mobil, atur harga sewa/jual, promo tag, stok, dan spesifikasi.
- **CRUD Rental & Workflow Status**: Approval booking rental, ubah status workflow (*Menunggu, Diproses, Berjalan, Selesai, Dibatalkan*), serta pengembalian deposit.
- **CRUD Penjualan & Invoice PDF**: Manajemen transaksi SPK pembelian unit, update status pembayaran, dan cetak **Invoice PDF**.
- **Customer CRM**: Database pelanggan, level keanggotaan (Member Tier Bronze/Silver/Gold/VIP), dan total akumulasi transaksi.
- **Promo & Voucher Management**: CRUD promo diskon, cashback, voucher, dan batas tanggal berlaku.
- **Approval Testimoni**: Konfirmasi & persetujuan ulasan sebelum dipublikasikan.
- **Galeri Showroom**: Upload & kelola dokumentasi foto showroom dan serah terima unit.
- **Laporan & Export Data**: Filter laporan (Harian, Mingguan, Bulanan, Tahunan) serta fitur **Export to CSV / Excel** dan **Print PDF**.
- **Pengaturan Sistem & SEO**: Kelola profil perusahaan, nomor WhatsApp CS, rekening bank, SEO Title, Meta Description, Google Maps embed, dan Google Analytics.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Glassmorphism UI
- **Animations**: Framer Motion
- **Database & Auth**: Supabase PostgreSQL & Supabase Auth
- **State Management**: Zustand
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Validation & Forms**: React Hook Form + Zod

---

## 🚀 Panduan Instalasi & Jalankan Lokal

1. **Clone & Install Dependencies**:
   ```bash
   npm install
   ```

2. **Jalankan Server Development**:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:3000`.

3. **Supabase Database Setup (Opsional)**:
   - Buat project baru di [Supabase Dashboard](https://supabase.com).
   - Eksekusi skrip `supabase/schema.sql` di SQL Editor Supabase.
   - Eksekusi skrip `supabase/seed.sql` untuk memasukkan data dummy.
   - Salin URL & Anon Key Supabase ke file `.env.local`:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxx
     ```

---

## ☁️ Dokumentasi Deployment ke Vercel

1. Push repository ke GitHub.
2. Buka dashboard [Vercel](https://vercel.com) dan klik **Add New Project**.
3. Pilih repository proyek ini.
4. Masukkan Environment Variables jika menggunakan Supabase.
5. Klik **Deploy**. Vercel akan secara otomatis membangun aplikasi Next.js 15.

---
*Built with ❤️ by Senior Full Stack Developer.*
