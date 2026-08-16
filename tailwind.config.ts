import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2563EB",
          primaryHover: "#1D4ED8",
          bg: "#0F172A",
          surface: "#111827",
          card: "#1F2937",
          textPrimary: "#F8FAFC",
          textSecondary: "#94A3B8",
          border: "#334155",
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          info: "#0EA5E9",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem", // 16px
        "3xl": "1.25rem", // 20px
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
        hover: "0 20px 40px -15px rgba(37, 99, 235, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
