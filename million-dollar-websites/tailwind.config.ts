import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Deep cinematic blacks
        ink: "#07080C",
        coal: "#0B0D13",
        graphite: "#11141C",
        card: "#12151E",
        // Champagne gold scale — the luxury accent
        gold: {
          100: "#FBF3DC",
          200: "#F6E7C1",
          300: "#EFD9A7",
          400: "#E6C27C",
          500: "#D7A94E",
          600: "#B9852F",
          700: "#8C6220",
          800: "#5E4115",
        },
        // Botswana sky blue — secondary accent, used sparingly
        sky: {
          300: "#A8D4F0",
          400: "#7CC0EA",
          500: "#4FA3D8",
          600: "#2E6E9E",
        },
        cream: "#F4F0E6",
        muted: "#A9AFBC",
        faint: "#6B7280",
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        "glow-gold": "0 0 24px rgba(215, 169, 78, 0.35), 0 0 80px rgba(215, 169, 78, 0.12)",
        "glow-gold-lg": "0 0 40px rgba(215, 169, 78, 0.45), 0 0 120px rgba(215, 169, 78, 0.18)",
        "glow-whatsapp": "0 0 24px rgba(37, 211, 102, 0.35), 0 8px 32px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 24px 48px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(230, 194, 124, 0.25)",
        elevated: "0 32px 64px -16px rgba(0, 0, 0, 0.7)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F6E7C1 0%, #E6C27C 35%, #D7A94E 65%, #B9852F 100%)",
        "gold-text": "linear-gradient(110deg, #F6E7C1 10%, #E6C27C 45%, #D7A94E 70%, #EFD9A7 95%)",
        "dusk-radial": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(215, 169, 78, 0.12), transparent)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(var(--float-rotate, 0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--float-rotate, 0deg))" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
        "scroll-hint": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(14px)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "float-slower": "float-slow 9.5s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2.2s ease-in-out infinite",
        "scroll-hint": "scroll-hint 2s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
