import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050D1D",
          900: "#071226",
          800: "#0B1B3A",
          700: "#12274F",
          600: "#1A3566",
          500: "#244780",
          200: "#CBD5E6",
          100: "#E8EDF5",
          50: "#F4F6FA",
        },
        gold: {
          700: "#8F6F10",
          600: "#A88418",
          500: "#C9A227",
          400: "#DFB83E",
          300: "#EBD072",
          200: "#F2E0A2",
          100: "#F8F0D4",
          50: "#FCF8EB",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(11, 27, 58, 0.06), 0 8px 24px -12px rgba(11, 27, 58, 0.12)",
        elevated: "0 10px 30px -12px rgba(11, 27, 58, 0.2), 0 4px 12px -4px rgba(11, 27, 58, 0.08)",
        gold: "0 8px 24px -6px rgba(201, 162, 39, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
