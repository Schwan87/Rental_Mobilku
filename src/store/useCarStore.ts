import { create } from "zustand";
import { Car } from "@/types";
import { INITIAL_CARS } from "@/lib/constants";

interface CarStore {
  cars: Car[];
  searchQuery: string;
  selectedCategory: string;
  selectedBrand: string;
  selectedFuel: string;
  selectedTransmission: string;
  priceRange: [number, number];
  sortBy: "terbaru" | "termurah" | "termahal" | "terlaris";
  
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: string) => void;
  setSelectedBrand: (brand: string) => void;
  setSelectedFuel: (fuel: string) => void;
  setSelectedTransmission: (trans: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSortBy: (sort: "terbaru" | "termurah" | "termahal" | "terlaris") => void;
  resetFilters: () => void;
  
  addCar: (car: Omit<Car, "id" | "createdAt">) => void;
  updateCar: (id: string, car: Partial<Car>) => void;
  deleteCar: (id: string) => void;
  getCarById: (id: string) => Car | undefined;
}

export const useCarStore = create<CarStore>((set, get) => ({
  cars: INITIAL_CARS,
  searchQuery: "",
  selectedCategory: "All",
  selectedBrand: "All",
  selectedFuel: "All",
  selectedTransmission: "All",
  priceRange: [0, 10000000000],
  sortBy: "terbaru",

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSelectedBrand: (selectedBrand) => set({ selectedBrand }),
  setSelectedFuel: (selectedFuel) => set({ selectedFuel }),
  setSelectedTransmission: (selectedTransmission) => set({ selectedTransmission }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setSortBy: (sortBy) => set({ sortBy }),
  
  resetFilters: () =>
    set({
      searchQuery: "",
      selectedCategory: "All",
      selectedBrand: "All",
      selectedFuel: "All",
      selectedTransmission: "All",
      priceRange: [0, 10000000000],
      sortBy: "terbaru",
    }),

  addCar: (newCarData) => {
    const newCar: Car = {
      ...newCarData,
      id: `car-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ cars: [newCar, ...state.cars] }));
  },

  updateCar: (id, updatedData) => {
    set((state) => ({
      cars: state.cars.map((c) => (c.id === id ? { ...c, ...updatedData } : c)),
    }));
  },

  deleteCar: (id) => {
    set((state) => ({ cars: state.cars.filter((c) => c.id !== id) }));
  },

  getCarById: (id) => {
    return get().cars.find((c) => c.id === id);
  },
}));
