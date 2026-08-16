-- ==============================================================================
-- GENTA PREMIUM AUTO - SUPABASE POSTGRESQL SEED DATA
-- Insert initial data for cars, promotions, testimonials, settings, and rentals
-- ==============================================================================

-- Seed Categories
INSERT INTO public.categories (id, name, slug, description) VALUES
('c1111111-1111-1111-1111-111111111111', 'Luxury MPV', 'luxury-mpv', 'Kabin mewah kelas satu'),
('c2222222-2222-2222-2222-222222222222', 'Sport Coupe', 'sport-coupe', 'Performa tinggi dan aerodinamis'),
('c3333333-3333-3333-3333-333333333333', 'Electric EV', 'electric-ev', 'Futuristik ramah lingkungan');

-- Seed Cars
INSERT INTO public.cars (id, name, brand, category_name, year, transmission, fuel, seats, buy_price, rent_price_per_day, promo_tag, is_popular, status, description, location) VALUES
('a1111111-1111-1111-1111-111111111111', 'Toyota Alphard 2.5 G ATPM', 'Toyota', 'Luxury MPV', 2024, 'Otomatis', 'Bensin', 7, 1420000000, 2500000, 'Diskon 15% VIP', true, 'Ready', 'Toyota Alphard menghadirkan kemewahan sekelas kabin first-class pesawat.', 'Jakarta Selatan'),
('a2222222-2222-2222-2222-222222222222', 'BMW 430i Coupe M Sport', 'BMW', 'Sport Coupe', 2023, 'Otomatis', 'Bensin', 4, 1650000000, 3200000, 'Cashback 5 Juta', true, 'Ready', 'Performa tinggi dikombinasikan dengan estetika coupe yang memukau.', 'Jakarta Barat'),
('a3333333-3333-3333-3333-333333333333', 'Hyundai Ioniq 6 Signature EV', 'Hyundai', 'Electric EV', 2024, 'Otomatis', 'Listrik (EV)', 5, 1220000000, 2100000, 'Bebas Ganjil Genap', true, 'Ready', 'Sedan listrik futuristik dengan efisiensi aerodinamis luar biasa.', 'Jakarta Pusat');

-- Seed Car Images
INSERT INTO public.car_images (car_id, url, is_primary) VALUES
('a1111111-1111-1111-1111-111111111111', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', true),
('a2222222-2222-2222-2222-222222222222', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', true),
('a3333333-3333-3333-3333-333333333333', 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80', true);

-- Seed Promotions
INSERT INTO public.promotions (code, title, discount_type, value, max_discount, valid_until, is_active) VALUES
('GENTA15', 'Diskon Rental Akhir Pekan', 'Percentage', 15, 500000, '2026-12-31', true),
('SULTAN5M', 'Cashback Pembelian Mobil Luxury', 'Fixed', 5000000, NULL, '2026-12-31', true);

-- Seed Testimonials
INSERT INTO public.testimonials (name, role, avatar_url, comment, rating, is_approved, car_name) VALUES
('Bambang Soesatyo', 'Pengusaha / CEO', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', 'Sewa Alphard untuk tamu VIP asing sangat memuaskan.', 5, true, 'Toyota Alphard 2.5 G'),
('Jessica Iskandar', 'Content Creator', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', 'Beli BMW 430i di sini prosesnya cepat sekali!', 5, true, 'BMW 430i Coupe M Sport');
