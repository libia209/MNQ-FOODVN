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
        ivory: "#FDFBF7",
        coconut: "#F4EFE6",
        terracotta: "#A8442A",
        ceramic: "#8C321A",
        indigo: "#1E3A4C",
        "hoian-gold": "#E8A838",
        ink: "#231F20",
        "ink-muted": "#5A524C",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "var(--font-merriweather)", "Georgia", "serif"],
        editorial: ["var(--font-merriweather)", "Georgia", "serif"],
        sans: ["var(--font-be-vietnam)", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(rgba(140, 50, 26, 0.03) 1px, transparent 0)",
      },
      backgroundSize: {
        "paper-grain": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
