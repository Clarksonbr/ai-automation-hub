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
        ink: "#070A12",
        panel: "#101522",
        line: "rgba(148, 163, 184, 0.22)"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(20, 184, 166, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
