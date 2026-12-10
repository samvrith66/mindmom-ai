import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { plum: "#21152F", violet: "#35214D", muted: "#7964A8", lavender: "#AA96D5", lilac: "#D8C9EF", blush: "#E8BCD5", ivory: "#F8F4FA" },
    fontFamily: { serif: ["Cormorant Garamond", "Georgia", "serif"], sans: ["Manrope Variable", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
