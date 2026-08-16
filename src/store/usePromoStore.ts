import { create } from "zustand";
import { Promo } from "@/types";
import { INITIAL_PROMOS } from "@/lib/constants";

interface PromoStore {
  promos: Promo[];
  addPromo: (promo: Omit<Promo, "id" | "usageCount">) => void;
  togglePromo: (id: string) => void;
  deletePromo: (id: string) => void;
  verifyPromoCode: (code: string) => Promo | undefined;
}

export const usePromoStore = create<PromoStore>((set, get) => ({
  promos: INITIAL_PROMOS,

  addPromo: (data) => {
    const newPromo: Promo = {
      ...data,
      id: `promo-${Date.now()}`,
      usageCount: 0,
    };
    set((state) => ({ promos: [newPromo, ...state.promos] }));
  },

  togglePromo: (id) => {
    set((state) => ({
      promos: state.promos.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)),
    }));
  },

  deletePromo: (id) => {
    set((state) => ({ promos: state.promos.filter((p) => p.id !== id) }));
  },

  verifyPromoCode: (code) => {
    return get().promos.find(
      (p) => p.code.toUpperCase() === code.trim().toUpperCase() && p.isActive
    );
  },
}));
