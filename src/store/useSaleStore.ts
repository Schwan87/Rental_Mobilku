import { create } from "zustand";
import { Sale, PaymentStatus } from "@/types";
import { INITIAL_SALES } from "@/lib/constants";

interface SaleStore {
  sales: Sale[];
  addSale: (sale: Omit<Sale, "id" | "saleCode" | "createdAt">) => Sale;
  updateSaleStatus: (id: string, saleStatus: "Diproses" | "Selesai" | "Dibatalkan") => void;
  updatePaymentStatus: (id: string, paymentStatus: PaymentStatus) => void;
}

export const useSaleStore = create<SaleStore>((set) => ({
  sales: INITIAL_SALES,

  addSale: (newSaleData) => {
    const codeNumber = Math.floor(100 + Math.random() * 900);
    const newSale: Sale = {
      ...newSaleData,
      id: `sale-${Date.now()}`,
      saleCode: `SALE-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${codeNumber}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ sales: [newSale, ...state.sales] }));
    return newSale;
  },

  updateSaleStatus: (id, saleStatus) => {
    set((state) => ({
      sales: state.sales.map((s) => (s.id === id ? { ...s, saleStatus } : s)),
    }));
  },

  updatePaymentStatus: (id, paymentStatus) => {
    set((state) => ({
      sales: state.sales.map((s) => (s.id === id ? { ...s, paymentStatus } : s)),
    }));
  },
}));
