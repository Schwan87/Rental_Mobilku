import { create } from "zustand";
import { Customer } from "@/types";
import { INITIAL_CUSTOMERS } from "@/lib/constants";

interface CustomerStore {
  customers: Customer[];
  addCustomer: (cust: Omit<Customer, "id" | "createdAt">) => void;
  updateCustomerTier: (id: string, memberTier: Customer["memberTier"]) => void;
}

export const useCustomerStore = create<CustomerStore>((set) => ({
  customers: INITIAL_CUSTOMERS,

  addCustomer: (data) => {
    const newCust: Customer = {
      ...data,
      id: `cust-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ customers: [newCust, ...state.customers] }));
  },

  updateCustomerTier: (id, memberTier) => {
    set((state) => ({
      customers: state.customers.map((c) => (c.id === id ? { ...c, memberTier } : c)),
    }));
  },
}));
