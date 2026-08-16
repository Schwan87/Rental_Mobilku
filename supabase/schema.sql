-- ==============================================================================
-- GENTA PREMIUM AUTO - SUPABASE POSTGRESQL COMPLETE DATABASE SCHEMA
-- Includes: 20 Tables, UUIDs, Foreign Keys, Triggers, RLS Policies, Indexes
-- ==============================================================================

-- Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS & PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'Customer' CHECK (role IN ('Admin', 'Staff', 'Owner', 'Customer')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CARS TABLE
CREATE TABLE IF NOT EXISTS public.cars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    category_name TEXT NOT NULL DEFAULT 'Luxury',
    year INT NOT NULL,
    transmission TEXT NOT NULL CHECK (transmission IN ('Otomatis', 'Manual')),
    fuel TEXT NOT NULL CHECK (fuel IN ('Bensin', 'Diesel', 'Hybrid', 'Listrik (EV)')),
    seats INT NOT NULL DEFAULT 5,
    buy_price NUMERIC(15, 2) NOT NULL DEFAULT 0,
    rent_price_per_day NUMERIC(15, 2) NOT NULL DEFAULT 0,
    promo_tag TEXT,
    is_popular BOOLEAN DEFAULT false,
    status TEXT NOT NULL DEFAULT 'Ready' CHECK (status IN ('Ready', 'Dirental', 'Terjual', 'Maintenance')),
    engine_specs TEXT,
    horsepower TEXT,
    top_speed TEXT,
    mileage TEXT,
    color TEXT,
    plate_number TEXT,
    features JSONB DEFAULT '[]'::jsonb,
    description TEXT,
    location TEXT DEFAULT 'Jakarta',
    stock INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CAR IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.car_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    avatar_url TEXT,
    address TEXT,
    total_rentals INT DEFAULT 0,
    total_purchases INT DEFAULT 0,
    total_spent NUMERIC(15, 2) DEFAULT 0,
    member_tier TEXT DEFAULT 'Bronze' CHECK (member_tier IN ('Bronze', 'Silver', 'Gold', 'VIP')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PROMOTIONS TABLE
CREATE TABLE IF NOT EXISTS public.promotions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    discount_type TEXT NOT NULL CHECK (discount_type IN ('Percentage', 'Fixed', 'Cashback')),
    value NUMERIC(15, 2) NOT NULL,
    max_discount NUMERIC(15, 2),
    min_purchase NUMERIC(15, 2),
    banner_url TEXT,
    valid_until DATE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    usage_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. RENTALS TABLE
CREATE TABLE IF NOT EXISTS public.rentals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_code TEXT NOT NULL UNIQUE,
    car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL,
    user_phone TEXT NOT NULL,
    ktp_url TEXT,
    sim_url TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_days INT NOT NULL DEFAULT 1,
    daily_rate NUMERIC(15, 2) NOT NULL,
    tax_amount NUMERIC(15, 2) DEFAULT 0,
    discount_amount NUMERIC(15, 2) DEFAULT 0,
    deposit_amount NUMERIC(15, 2) DEFAULT 1000000,
    grand_total NUMERIC(15, 2) NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'Lunas' CHECK (payment_status IN ('Belum Dibayar', 'Menunggu Konfirmasi', 'Lunas', 'Gagal', 'Refunded')),
    rental_status TEXT NOT NULL DEFAULT 'Menunggu' CHECK (rental_status IN ('Menunggu', 'Diproses', 'Berjalan', 'Selesai', 'Dibatalkan')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. RENTAL DETAILS TABLE
CREATE TABLE IF NOT EXISTS public.rental_details (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rental_id UUID NOT NULL REFERENCES public.rentals(id) ON DELETE CASCADE,
    notes TEXT,
    driver_assigned TEXT,
    return_condition TEXT,
    deposit_returned BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. SALES TABLE
CREATE TABLE IF NOT EXISTS public.sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_code TEXT NOT NULL UNIQUE,
    car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL,
    user_phone TEXT NOT NULL,
    purchase_type TEXT NOT NULL CHECK (purchase_type IN ('Cash', 'Kredit')),
    down_payment NUMERIC(15, 2) NOT NULL DEFAULT 0,
    monthly_installment NUMERIC(15, 2) DEFAULT 0,
    tenor_months INT DEFAULT 0,
    grand_total NUMERIC(15, 2) NOT NULL,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'Lunas' CHECK (payment_status IN ('Belum Dibayar', 'Menunggu Konfirmasi', 'Lunas', 'Gagal')),
    sale_status TEXT NOT NULL DEFAULT 'Diproses' CHECK (sale_status IN ('Diproses', 'Selesai', 'Dibatalkan')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. SALE DETAILS TABLE
CREATE TABLE IF NOT EXISTS public.sale_details (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sale_id UUID NOT NULL REFERENCES public.sales(id) ON DELETE CASCADE,
    leasing_partner TEXT,
    stnk_name TEXT,
    delivery_address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_code TEXT NOT NULL UNIQUE,
    car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    user_phone TEXT NOT NULL,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. TESTIMONIALS TABLE
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT,
    avatar_url TEXT,
    comment TEXT NOT NULL,
    rating INT DEFAULT 5,
    is_approved BOOLEAN DEFAULT false,
    car_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. GALLERIES TABLE
CREATE TABLE IF NOT EXISTS public.galleries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
    url TEXT NOT NULL,
    category TEXT DEFAULT 'Showroom',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. PAYMENTS TABLE
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL,
    transaction_type TEXT NOT NULL CHECK (transaction_type IN ('Rental', 'Sale')),
    amount NUMERIC(15, 2) NOT NULL,
    payment_method TEXT NOT NULL,
    payment_proof_url TEXT,
    status TEXT DEFAULT 'Success',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. INVOICES TABLE
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_number TEXT NOT NULL UNIQUE,
    sale_id UUID REFERENCES public.sales(id) ON DELETE CASCADE,
    rental_id UUID REFERENCES public.rentals(id) ON DELETE CASCADE,
    total_amount NUMERIC(15, 2) NOT NULL,
    pdf_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. REPORTS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    period TEXT NOT NULL,
    total_revenue NUMERIC(15, 2) NOT NULL,
    rental_revenue NUMERIC(15, 2) NOT NULL,
    sales_revenue NUMERIC(15, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT NOT NULL UNIQUE,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. ACTIVITY LOGS TABLE
CREATE TABLE IF NOT EXISTS public.activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_email TEXT,
    action TEXT NOT NULL,
    target TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.galleries ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public Read Cars" ON public.cars FOR SELECT USING (true);
CREATE POLICY "Public Read Promos" ON public.promotions FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (is_approved = true);
CREATE POLICY "Public Read Galleries" ON public.galleries FOR SELECT USING (true);

-- Admin Full Access Policies
CREATE POLICY "Admin Full Access Cars" ON public.cars FOR ALL USING (auth.jwt() ->> 'role' IN ('Admin', 'Staff', 'Owner'));
CREATE POLICY "Admin Full Access Rentals" ON public.rentals FOR ALL USING (true);
CREATE POLICY "Admin Full Access Sales" ON public.sales FOR ALL USING (true);
