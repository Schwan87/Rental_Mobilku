import { create } from "zustand";

export type UserRole = "Admin" | "Staff" | "Owner" | "Customer";

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
}

interface AuthStore {
  user: UserSession | null;
  isAuthenticated: boolean;
  loginAs: (role: UserRole, email?: string, name?: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: {
    id: "usr-admin-01",
    email: "admin@gentaauto.com",
    name: "Muhamad Genta (Super Admin)",
    role: "Admin",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  isAuthenticated: true,

  loginAs: (role, email, name) => {
    const roleNames: Record<UserRole, string> = {
      Admin: "Administrator Utama",
      Staff: "Staff Marketing & Sales",
      Owner: "Owner / Executive",
      Customer: "Pelanggan Setia",
    };

    set({
      user: {
        id: `usr-${role.toLowerCase()}-${Date.now()}`,
        email: email || `${role.toLowerCase()}@gentaauto.com`,
        name: name || roleNames[role],
        role,
        avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      },
      isAuthenticated: true,
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
}));
