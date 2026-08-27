import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0c0e",
        "ink-2": "#131417",
        "ink-3": "#1b1d21",
        line: "#2a2c31",
        cream: "#faf9f6",
        "cream-2": "#eee3cc",
        "cream-3": "#e4e0d4",
        muted: "#a9a8a4",
        gold: "#b6904f",
        "gold-2": "#93753e",
        buy: "#0fa858",
        "buy-2": "#0b7f43",
        sell: "#d81f2f",
        "sell-2": "#a91423",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #0b0c0e 85%), repeating-linear-gradient(0deg, rgba(250,249,246,0.05) 0, rgba(250,249,246,0.05) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(250,249,246,0.05) 0, rgba(250,249,246,0.05) 1px, transparent 1px, transparent 48px)",
      },
    },
  },
  plugins: [],
};
export default config;
