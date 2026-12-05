import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#19152d", brand: { DEFAULT: "#743cff", light: "#f1eaff" } }, fontFamily: { sans: ["var(--font-dm-sans)"], display: ["var(--font-space-grotesk)"] }, boxShadow: { soft: "0 12px 35px rgba(56,33,107,.06)" } } },
  plugins: []
};
export default config;