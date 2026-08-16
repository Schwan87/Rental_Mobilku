import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Genta Premium Auto - Rental & Penjualan Mobil Luxury Indonesia",
  description: "Platform rental dan penjualan mobil baru/bekas luxury terpercaya. Toyota Alphard, BMW, Mercedes-Benz, Hyundai EV. Asuransi 24 jam & layanan VVIP.",
  keywords: ["Rental Mobil Jakarta", "Sewa Alphard", "Beli Mobil Mewah", "BMW Coupe", "Mercedes AMG", "Genta Auto"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-[#0F172A] text-[#F8FAFC] min-h-screen flex flex-col selection:bg-blue-600 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
