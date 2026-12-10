import type { Config } from "tailwindcss";

/**
 * ENGEZHA — Design System v2 (Prompt 03, rebuilt v13 for the logo)
 * Central tokens. Every page/component must use these tokens and the
 * shared components in src/components/ui/ — no per-page colour, radius,
 * shadow, or type inventions.
 *
 * Brand identity v15 — the OFFICIAL ENGEZHA colour system, from
 * the uploaded logo: midnight #0B1020 / slate neutrals, cloud-white
 * canvas #F8FAFC, primary purple #6D28D9, vivid #9333EA, accent
 * #7C3AED, light purple #C084FC, lavender #F3E8FF, dark mode
 * #0B1020 / #111827 / #1F2937 with dark accent #A855F7.
 * Distribution 65/25/10: neutrals dominate, purple is the 10%
 * accent (buttons, active nav, links, icon accents). Three
 * controlled gradients in globals.css: .brand-gradient (primary),
 * .brand-gradient-soft, .brand-gradient-dark. Interaction colours
 * are the official #38BDF8 / #22C55E / #F59E0B / #EF4444, used
 * only semantically (text uses the AA-safe *Text shades).
 * Rule: no Sparkles / Wand icons anywhere.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Official ENGEZHA palette (v15) — from the uploaded logo.
          // Neutrals are the logo's own slate/midnight scale; purple
          // is the 10% accent, not the whole page (65/25/10).
          ink: "#0B1020", // Midnight — headings & deep neutral
          indigo: "#6D28D9", // Primary purple — icons/labels on light (6.7:1)
          canvas: "#F8FAFC", // Cloud white — light canvas
          // Official logo purples: hexagon #9333EA → #6D28D9 → #3B0764,
          // wordmark "HA" #7C3AED, light purple #C084FC, lavender #F3E8FF.
          violet: "#7C3AED",
          violetDeep: "#3B0764",
          violetLight: "#C084FC",
          violetSoft: "#F3E8FF",
          violetPale: "#F3E8FF",
          primaryLight: "#9333EA", // Vivid purple — gradients & highlights
          lavender: "#C084FC", // Light purple — alias of violetLight
          soft: "#F3E8FF", // Lavender — alias of violetPale
          mist: "#F1F5F9", // Surface secondary — skeletons & tints

          // Semantic light-mode tokens (official neutrals)
          bg: "#F8FAFC",
          card: "#FFFFFF",
          surfaceSecondary: "#F1F5F9",
          text: "#1E293B", // Text primary
          heading: "#0B1020", // Alias of ink
          muted: "#475569", // Text secondary (slate-600)
          textMuted: "#94A3B8", // Text muted — decorative/disabled only
          primary: "#6D28D9", // Violet-700 — white text 7.1:1
          primaryHover: "#5B21B6",
          accent: "#7C3AED", // Accent purple
          accentHover: "#6D28D9",
          action: "#6D28D9",
          actionHover: "#5B21B6",
          deep: "#3B0764", // Logo deep end — gradients & highlights
          subtle: "#F1F5F9",
          border: "#E2E8F0",
          // Interaction colours — official hues. The base token is the
          // fill/icon hue; the *Text token is its AA-safe shade for
          // text on light backgrounds (e.g. #22C55E is 2.5:1 as text,
          // so badges read #15803D). In dark mode the base hue reads
          // directly on the dark background.
          success: "#22C55E",
          successText: "#15803D",
          successSoft: "#DCFCE7",
          warning: "#F59E0B",
          warningText: "#B45309",
          warningSoft: "#FEF3C7",
          error: "#EF4444",
          errorText: "#B91C1C",
          errorSoft: "#FEE2E2",
          info: "#38BDF8",
          infoText: "#0369A1",
          infoSoft: "#E0F2FE",
          // Back-compat aliases (existing code uses these names)
          positive: "#15803D",
          attention: "#7C3AED",
          // Third-party brand colour, tokenised once (was copy-pasted in 3 files)
          whatsapp: "#25D366",
          whatsappHover: "#1EBE5B",

          // Semantic dark-mode tokens — official dark scale.
          dark: {
            bg: "#0B1020",
            surface: "#111827",
            elevated: "#1F2937",
            border: "#334155",
            primary: "#A855F7", // Dark accent — links/icons/eyebrow
            action: "#A855F7",
            text: "#CBD5E1", // Dark body text
            muted: "#94A3B8", // Dark muted text
            violet: "#A855F7",
            success: "#22C55E",
            successSoft: "#064E3B",
            warning: "#F59E0B",
            warningSoft: "#451A03",
            error: "#EF4444",
            errorSoft: "#450A0A",
            info: "#38BDF8",
            infoSoft: "#0C4A6E",
          },
        },
      },
      fontFamily: {
        logo: [
          "var(--font-logo)",
          "'Plus Jakarta Sans'",
          "sans-serif",
        ],
        arabic: [
          "var(--font-arabic)",
          "Cairo",
          "var(--font-latin)",
          "'Plus Jakarta Sans'",
          "sans-serif",
        ],
        latin: [
          "var(--font-latin)",
          "'Plus Jakarta Sans'",
          "var(--font-arabic)",
          "Cairo",
          "sans-serif",
        ],
        sans: [
          "var(--font-arabic)",
          "Cairo",
          "var(--font-latin)",
          "'Plus Jakarta Sans'",
          "sans-serif",
        ],
      },
      // Typography scale — one scale, used via text-display / text-h1 …
      // Arabic and Latin share the scale; line-height is generous for Arabic.
      fontSize: {
        display: ["2.5rem", { lineHeight: "3rem", letterSpacing: "-0.02em", fontWeight: "800" }],
        h1: ["2rem", { lineHeight: "2.5rem", letterSpacing: "-0.015em", fontWeight: "800" }],
        h2: ["1.75rem", { lineHeight: "2.25rem", letterSpacing: "-0.01em", fontWeight: "800" }],
        h3: ["1.375rem", { lineHeight: "1.875rem", fontWeight: "700" }],
        h4: ["1.125rem", { lineHeight: "1.625rem", fontWeight: "700" }],
        body: ["1rem", { lineHeight: "1.625rem", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.375rem", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.375rem", fontWeight: "600" }],
        caption: ["0.75rem", { lineHeight: "1.125rem", fontWeight: "600" }],
        eyebrow: ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.2em", fontWeight: "700" }],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },
      // Spacing — 4px base (Tailwind default). Sections use py-16 sm:py-24;
      // do not invent one-off section paddings.
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      maxWidth: {
        container: "80rem", // 1280px — the one page container
        content: "56rem", // 896px — long-form reading width
        narrow: "42rem", // 672px — forms / auth
      },
      borderRadius: {
        sm: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        sm: "0 2px 8px -2px rgba(11, 16, 32, 0.06)",
        md: "0 12px 32px -12px rgba(11, 16, 32, 0.10)",
        lg: "0 24px 48px -16px rgba(11, 16, 32, 0.16)",
        editorial: "0 12px 32px -12px rgba(11, 16, 32, 0.10)",
        "editorial-lg": "0 24px 48px -16px rgba(11, 16, 32, 0.16)",
        focus: "0 0 0 3px rgba(109, 40, 217, 0.25)",
      },
      // Breakpoints — Tailwind defaults, stated explicitly so pages
      // never invent their own: sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      // Motion — purposeful only: fade/slide on entry, 150–300ms.
      // No floating, glowing, or decorative animation.
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
        slow: "300ms",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 300ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 200ms ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
