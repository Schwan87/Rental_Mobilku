import { create } from "zustand";
import { Testimonial } from "@/types";
import { INITIAL_TESTIMONIALS } from "@/lib/constants";

interface TestimonialStore {
  testimonials: Testimonial[];
  addTestimonial: (testi: Omit<Testimonial, "id" | "isApproved" | "createdAt">) => void;
  approveTestimonial: (id: string) => void;
  rejectTestimonial: (id: string) => void;
  deleteTestimonial: (id: string) => void;
}

export const useTestimonialStore = create<TestimonialStore>((set) => ({
  testimonials: INITIAL_TESTIMONIALS,

  addTestimonial: (data) => {
    const newTesti: Testimonial = {
      ...data,
      id: `testi-${Date.now()}`,
      isApproved: false,
      createdAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({ testimonials: [newTesti, ...state.testimonials] }));
  },

  approveTestimonial: (id) => {
    set((state) => ({
      testimonials: state.testimonials.map((t) => (t.id === id ? { ...t, isApproved: true } : t)),
    }));
  },

  rejectTestimonial: (id) => {
    set((state) => ({
      testimonials: state.testimonials.map((t) => (t.id === id ? { ...t, isApproved: false } : t)),
    }));
  },

  deleteTestimonial: (id) => {
    set((state) => ({
      testimonials: state.testimonials.filter((t) => t.id !== id),
    }));
  },
}));
