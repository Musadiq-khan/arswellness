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
        teal: {
          primary: "#0F5B58",
          hover: "#0A4543",
          midnight: "#093735",
          line: "#1E5C59",
          mist: "#E9F4F2",
        },
        turquoise: {
          DEFAULT: "#2BB3AE",
          deep: "#1A8F8A",
        },
        gold: {
          DEFAULT: "#C9A24B",
          hover: "#B58F3B",
          active: "#9E7A2E",
          light: "#E9D9A8",
        },
        ivory: "#FBF7EE",
        parchment: "#F3ECDD",
        ink: "#14282A",
        muted: "#56696A",
        sand: "#E4DAC3",
        moss: "#2F7D5B",
        terracotta: "#B5473A",
        // Semantic temperature-aware CSS variable mappings
        section: {
          bg: "var(--section-bg)",
          text: "var(--section-text)",
          muted: "var(--section-muted)",
          accent: "var(--section-accent)",
          "accent-hover": "var(--section-accent-hover)",
          "accent-text": "var(--section-accent-text)",
          highlight: "var(--section-highlight)",
          border: "var(--section-border)",
          surface: "var(--section-surface)",
        },
      },
      fontFamily: {
        serif: ["'Fraunces Variable'", "Fraunces", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        studio: "1240px",
        measure: "66ch",
      },
      borderRadius: {
        card: "20px",
        "card-sm": "14px",
        field: "10px",
        arch: "220px 220px 20px 20px",
      },
      boxShadow: {
        "teal-rest":
          "0 1px 2px rgba(15, 76, 74, 0.06), 0 8px 24px rgba(15, 76, 74, 0.07)",
        "teal-hover":
          "0 2px 4px rgba(15, 76, 74, 0.08), 0 18px 44px rgba(15, 76, 74, 0.14)",
        "gold-glow": "0 0 0 4px rgba(201, 162, 75, 0.28)",
        "cool-rest":
          "0 2px 6px rgba(4, 24, 23, 0.28), 0 16px 36px rgba(4, 24, 23, 0.36)",
      },
      keyframes: {
        "watermark-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(6px, -8px, 0) rotate(1.2deg)" },
        },
      },
      animation: {
        "watermark-drift": "watermark-drift 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
