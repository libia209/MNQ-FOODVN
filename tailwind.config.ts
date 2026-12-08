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
        ivory: "#FAF6F0",
        coconut: "#F3ECE1",
        terracotta: "#C0562B",
        ceramic: "#9E411C",
        indigo: "#1A1D24",
        "hoian-gold": "#E5A93C",
        ink: "#1A1D24",
        "ink-muted": "#59524C",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "var(--font-merriweather)", "Georgia", "serif"],
        editorial: ["var(--font-merriweather)", "Georgia", "serif"],
        sans: ["var(--font-be-vietnam)", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(rgba(192, 86, 43, 0.035) 1px, transparent 0)",
      },
      backgroundSize: {
        "paper-grain": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
