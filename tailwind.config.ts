import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.tsx", "./components/**/*.tsx", "./lib/**/*.ts"],
  theme: { extend: {
    colors: { bg: "var(--bg)", card: "var(--card)", ink: "var(--ink)", line: "var(--line)", primary: "#0D9488", accent: "#4F46E5" },
    fontFamily: { ar: ["var(--cairo)", "sans-serif"], en: ["var(--poppins)", "sans-serif"] },
  } },
} satisfies Config;
