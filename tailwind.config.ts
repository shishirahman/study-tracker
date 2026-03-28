import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        bg: "#0f0f13",
        surface: "#18181f",
        surface2: "#1e1e28",
        surface3: "#25252f",
        border: "#2e2e3a",
        accent: "#7c6af7",
        accent2: "#f7a26a",
        danger: "#f26a6a",
        success: "#6af7a2",
        textMain: "#e8e8f0",
        muted: "#7a7a8e",
      },
    },
  },
  plugins: [],
};

export default config;
