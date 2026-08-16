import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CompanySettings } from "@/types";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface SettingsStore {
  settings: CompanySettings;
  updateSettings: (newSettings: Partial<CompanySettings>) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: DEFAULT_SETTINGS,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: "genta_auto_settings_v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
