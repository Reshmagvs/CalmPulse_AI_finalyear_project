import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#172C4D",
        blue: "#3185D8",
        teal: "#24A6A0",
        mint: "#DDF5EA",
        softcyan: "#E7F4FC",
        bg: "#F5F8FC",
        highrisk: "#E76B73",
        modrisk: "#F2B75B",
        lowrisk: "#62BD91",
        neutral: "#8291A5",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
