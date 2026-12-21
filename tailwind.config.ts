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
        medicalBlue: "#2476B9",
        deepNavy: "#173B5C",
        aquaTeal: "#20A9A5",
        iceBlue: "#EAF5FA",
        softGrey: "#F3F6F8",
        whatsapp: "#25D366",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        secondary: ["var(--font-manrope)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(23, 59, 92, 0.08)",
        card: "0 14px 44px -16px rgba(36, 118, 185, 0.12)",
        cardHover: "0 24px 60px -16px rgba(23, 59, 92, 0.18)",
        float: "0 18px 40px -10px rgba(32, 169, 165, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
