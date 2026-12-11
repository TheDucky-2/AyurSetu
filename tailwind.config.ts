import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#174735",
        deep: "#10382B",
        gold: "#C9A45C",
        ivory: "#F7F3E8",
        sage: "#A8B7A0",
        ink: "#24352D",
        muted: "#718078"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};
export default config;
