import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0d",
        graphite: "#17171b",
        bone: "#f5f1e8",
        silk: "#fbfaf7",
        crimson: "#b03a48",
        sage: "#8fae9b",
        brass: "#c6a15b"
      },
      boxShadow: {
        editorial: "0 20px 80px rgba(0, 0, 0, 0.28)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
