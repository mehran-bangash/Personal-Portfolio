import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-clash)", "sans-serif"],
      },
      colors: {
        cyan: {
          DEFAULT: "#06b6d4",
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        brand: {
          cyan: "#06b6d4",
          indigo: "#6366f1",
          dark: "#0a0f1e",
          card: "#111827",
          border: "#1f2937",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "slide-in": "slideIn 0.5s ease forwards",
        typewriter: "typewriter 3s steps(40) forwards",
        blink: "blink 0.8s step-end infinite",
        "bounce-slow": "bounce 3s infinite",
        "scale-in": "scaleIn 0.4s ease forwards",
        "count-up": "countUp 0.8s ease forwards",
        "border-spin": "borderSpin 4s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        borderSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-brand": "linear-gradient(135deg, #06b6d4, #6366f1)",
        "gradient-brand-r": "linear-gradient(135deg, #6366f1, #06b6d4)",
        "card-shine": "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.03) 45%, transparent 50%)",
        "mesh-1": "radial-gradient(at 40% 20%, hsla(189,100%,41%,0.08) 0px, transparent 50%)",
        "mesh-2": "radial-gradient(at 80% 0%, hsla(241,100%,70%,0.06) 0px, transparent 50%)",
        "mesh-3": "radial-gradient(at 0% 50%, hsla(189,100%,41%,0.05) 0px, transparent 50%)",
        "grid-pattern": "linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "40px 40px",
        "shimmer": "200% 100%",
      },
      boxShadow: {
        "cyan-sm": "0 2px 12px rgba(6,182,212,0.15)",
        "cyan-md": "0 4px 24px rgba(6,182,212,0.2)",
        "cyan-lg": "0 8px 40px rgba(6,182,212,0.25)",
        "card": "0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)",
        "card-hover": "0 10px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(6,182,212,0.2)",
        "glow": "0 0 20px rgba(6,182,212,0.3)",
        "glow-lg": "0 0 40px rgba(6,182,212,0.2)",
        "inner-glow": "inset 0 0 20px rgba(6,182,212,0.1)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      screens: {
        xs: "475px",
      },
    },
  },
  plugins: [],
};

export default config;
