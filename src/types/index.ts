export type TransmissionType = "Otomatis" | "Manual";
export type FuelType = "Bensin" | "Diesel" | "Hybrid" | "Listrik (EV)";
export type CarCategory = "SUV" | "Sedan" | "MPV" | "Luxury" | "Sport" | "Hatchback";
export type CarStatus = "Ready" | "Dirental" | "Terjual" | "Maintenance";

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: CarCategory;
  year: number;
  transmission: TransmissionType;
  fuel: FuelType;
  seats: number;
  buyPrice: number;
  rentPricePerDay: number;
  images: string[];
  promoTag?: string; // e.g. "Diskon 15%", "Cashback 5 Juta"
  isPopular: boolean;
  status: CarStatus;
  specs: {
    engine?: string;
    horsePower?: string;
    topSpeed?: string;
    mileage?: string;
    color?: string;
    plateNumber?: string;
  };
  features: string[];
  description: string;
  location: string;
  stock: number;
  createdAt: string;
}

export type RentalStatus = "Menunggu" | "Diproses" | "Berjalan" | "Selesai" | "Dibatalkan";
export type PaymentStatus = "Belum Dibayar" | "Menunggu Konfirmasi" | "Lunas" | "Gagal" | "Refunded";

export interface Rental {
  id: string;
  bookingCode: string;
  carId: string;
  car?: Car;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  ktpUrl?: string;
  simUrl?: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRate: number;
  taxAmount: number;
  discountAmount: number;
  depositAmount: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  rentalStatus: RentalStatus;
  notes?: string;
  createdAt: string;
}

export type PurchaseType = "Cash" | "Kredit";

export interface Sale {
  id: string;
  saleCode: string;
  carId: string;
  car?: Car;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  purchaseType: PurchaseType;
  downPayment: number;
  monthlyInstallment: number;
  tenorMonths: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  saleStatus: "Diproses" | "Selesai" | "Dibatalkan";
  createdAt: string;
}

export type MemberTier = "Bronze" | "Silver" | "Gold" | "VIP";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  address: string;
  totalRentals: number;
  totalPurchases: number;
  totalSpent: number;
  memberTier: MemberTier;
  createdAt: string;
}

export interface Promo {
  id: string;
  code: string;
  title: string;
  discountType: "Percentage" | "Fixed" | "Cashback";
  value: number;
  maxDiscount?: number;
  minPurchase?: number;
  bannerUrl?: string;
  validUntil: string;
  isActive: boolean;
  usageCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  comment: string;
  rating: number;
  isApproved: boolean;
  carName?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  mediaType: "image" | "video";
  url: string;
  category: "Showroom" | "Delivery" | "Event" | "Customer";
  createdAt: string;
}

export interface BankAccount {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface CompanySettings {
  name: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  operatingHours: string;
  socialMedia: {
    instagram: string;
    facebook: string;
    youtube: string;
    tiktok: string;
  };
  bankAccounts: BankAccount[];
  seoTitle: string;
  seoDescription: string;
  googleMapsEmbed: string;
  googleAnalyticsId: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: "info" | "warning" | "success" | "danger";
}
