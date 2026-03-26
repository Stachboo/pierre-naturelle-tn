import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Pierre Naturelle Tunisienne
        stone: {
          dark: "#1a1612",
          mid: "#2e2820",
          warm: "#3d3228",
        },
        travertin: {
          DEFAULT: "#c9a96e",
          light: "#e8d5b0",
          pale: "#f5ede0",
        },
        marble: {
          grey: "#8a8680",
          light: "#d4d0cb",
        },
        offwhite: "#faf8f5",
        accent: "#b8860b",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        body: ['"DM Sans"', "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
      fontSize: {
        // Échelle typographique custom
        "display-xl": ["clamp(42px, 6vw, 80px)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(28px, 4vw, 48px)", { lineHeight: "1.1" }],
        "display-md": ["clamp(22px, 3vw, 36px)", { lineHeight: "1.15" }],
        "display-sm": ["20px", { lineHeight: "1.2" }],
      },
      borderColor: {
        border: "rgba(201,169,110,0.2)",
      },
      spacing: {
        section: "80px",
        "section-mobile": "48px",
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.4)" },
          "50%": { boxShadow: "0 0 0 10px rgba(37, 211, 102, 0)" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
