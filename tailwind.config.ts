import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        canvas: "#11141d",
        canvasSubtle: "#161a25",
        surface: "#1a1f2c",
        surfaceElevated: "#212738",
        surfaceHover: "#262d40",
        border: "rgba(255, 255, 255, 0.07)",
        input: "rgba(255, 255, 255, 0.05)",
        ring: "rgba(56, 189, 248, 0.3)",
        background: "#11141d",
        foreground: "#f1f5f9",
        primary: {
          DEFAULT: "#38bdf8",
          foreground: "#0b1329",
          subtle: "#0284c7",
          glow: "rgba(56, 189, 248, 0.15)",
        },
        secondary: {
          DEFAULT: "#1e2434",
          foreground: "#f1f5f9",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#f8fafc",
        },
        muted: {
          DEFAULT: "#1a2030",
          foreground: "#94a3b8",
        },
        accent: {
          DEFAULT: "#242c3f",
          foreground: "#f1f5f9",
        },
        card: {
          DEFAULT: "#1a1f2c",
          foreground: "#f1f5f9",
        },
      },
      borderRadius: {
        lg: "18px",
        md: "14px",
        sm: "10px",
        xl: "22px",
        "2xl": "28px",
        "3xl": "34px",
      },
      boxShadow: {
        "neomorph-outset": "8px 8px 22px rgba(0, 0, 0, 0.55), -8px -8px 22px rgba(255, 255, 255, 0.035)",
        "neomorph-outset-sm": "4px 4px 12px rgba(0, 0, 0, 0.45), -4px -4px 12px rgba(255, 255, 255, 0.03)",
        "neomorph-outset-lg": "14px 14px 34px rgba(0, 0, 0, 0.65), -12px -12px 30px rgba(255, 255, 255, 0.045)",
        "neomorph-inset": "inset 4px 4px 10px rgba(0, 0, 0, 0.6), inset -3px -3px 10px rgba(255, 255, 255, 0.03)",
        "neomorph-inset-sm": "inset 2px 2px 6px rgba(0, 0, 0, 0.5), inset -2px -2px 6px rgba(255, 255, 255, 0.025)",
        "neomorph-pressed": "inset 4px 4px 12px rgba(0, 0, 0, 0.7), inset -3px -3px 8px rgba(255, 255, 255, 0.04)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
        heading: ["var(--font-heading)", "Outfit", "Plus Jakarta Sans", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0", opacity: "0" },
          to: { height: "var(--radix-accordion-content-height)", opacity: "1" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)", opacity: "1" },
          to: { height: "0", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.02)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        float: "float 6s ease-in-out infinite",
        "pulse-subtle": "pulse-subtle 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
