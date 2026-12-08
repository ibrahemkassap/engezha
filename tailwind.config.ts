import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Core International Technology Palette
          navy: "#101B35",        // Deep Navy — Authority, Engineering Precision
          indigo: "#343B75",      // Indigo — Primary Technology Accent
          ivory: "#F5F3EE",       // Ivory — Editorial Light Canvas
          gold: "#C5A66B",        // Champagne Gold — Sparingly Used Distinction
          mist: "#E5EBF5",        // Mist — Soft Surface & Subtle Tint

          // Semantic Light Mode Tokens
          bg: "#F5F3EE",
          card: "#FFFFFF",
          text: "#101B35",
          muted: "#4A5670",
          primary: "#343B75",
          primaryHover: "#101B35",
          accent: "#C5A66B",
          accentHover: "#B09055",
          action: "#101B35",
          actionHover: "#343B75",
          deep: "#101B35",
          subtle: "#E5EBF5",
          border: "#D8E0EE",
          positive: "#15803D",
          attention: "#C5A66B",
          error: "#DC2626",

          // Semantic Dark Mode Tokens
          dark: {
            bg: "#0A1124",
            surface: "#101B35",
            elevated: "#172546",
            border: "#223259",
            primary: "#7E88D9",
            action: "#C5A66B",
            text: "#F5F3EE",
            muted: "#A6B2CC",
          },
        },
      },
      fontFamily: {
        arabic: [
          "var(--font-arabic)",
          "IBM Plex Sans Arabic",
          "var(--font-latin)",
          "Manrope",
          "sans-serif",
        ],
        latin: [
          "var(--font-latin)",
          "Manrope",
          "var(--font-arabic)",
          "IBM Plex Sans Arabic",
          "sans-serif",
        ],
        sans: [
          "var(--font-arabic)",
          "IBM Plex Sans Arabic",
          "var(--font-latin)",
          "Manrope",
          "sans-serif",
        ],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        editorial: "0 12px 32px -12px rgba(16, 27, 53, 0.10)",
        "editorial-lg": "0 24px 48px -16px rgba(16, 27, 53, 0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
