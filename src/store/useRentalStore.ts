import { create } from "zustand";
import { Rental, RentalStatus, PaymentStatus } from "@/types";
import { INITIAL_RENTALS } from "@/lib/constants";

interface RentalStore {
  rentals: Rental[];
  addRental: (rental: Omit<Rental, "id" | "bookingCode" | "createdAt">) => Rental;
  updateRentalStatus: (id: string, rentalStatus: RentalStatus) => void;
  updatePaymentStatus: (id: string, paymentStatus: PaymentStatus) => void;
  deleteRental: (id: string) => void;
}

export const useRentalStore = create<RentalStore>((set) => ({
  rentals: INITIAL_RENTALS,

  addRental: (newRentalData) => {
    const codeNumber = Math.floor(100 + Math.random() * 900);
    const newRental: Rental = {
      ...newRentalData,
      id: `rent-${Date.now()}`,
      bookingCode: `RENT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${codeNumber}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ rentals: [newRental, ...state.rentals] }));
    return newRental;
  },

  updateRentalStatus: (id, rentalStatus) => {
    set((state) => ({
      rentals: state.rentals.map((r) => (r.id === id ? { ...r, rentalStatus } : r)),
    }));
  },

  updatePaymentStatus: (id, paymentStatus) => {
    set((state) => ({
      rentals: state.rentals.map((r) => (r.id === id ? { ...r, paymentStatus } : r)),
    }));
  },

  deleteRental: (id) => {
    set((state) => ({ rentals: state.rentals.filter((r) => r.id !== id) }));
  },
}));
