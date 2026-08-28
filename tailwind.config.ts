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
        canvas: "#13161f",
        canvasSubtle: "#181c26",
        surface: "#1a1e2a",
        surfaceElevated: "#212635",
        surfaceHover: "#232938",
        border: "rgba(255, 255, 255, 0.07)",
        input: "rgba(255, 255, 255, 0.05)",
        ring: "rgba(148, 163, 184, 0.2)",
        background: "#13161f",
        foreground: "#f1f5f9",
        primary: {
          DEFAULT: "#38bdf8",
          foreground: "#0f172a",
          subtle: "#0ea5e9",
        },
        secondary: {
          DEFAULT: "#1e2433",
          foreground: "#f1f5f9",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#f8fafc",
        },
        muted: {
          DEFAULT: "#1e2433",
          foreground: "#94a3b8",
        },
        accent: {
          DEFAULT: "#252d3f",
          foreground: "#f1f5f9",
        },
        card: {
          DEFAULT: "#1a1e2a",
          foreground: "#f1f5f9",
        },
      },
      borderRadius: {
        lg: "18px",
        md: "14px",
        sm: "10px",
        xl: "22px",
        "2xl": "26px",
      },
      boxShadow: {
        "neomorph-outset": "6px 6px 18px rgba(0, 0, 0, 0.5), -6px -6px 18px rgba(255, 255, 255, 0.04)",
        "neomorph-outset-sm": "3px 3px 10px rgba(0, 0, 0, 0.45), -3px -3px 10px rgba(255, 255, 255, 0.03)",
        "neomorph-outset-lg": "10px 10px 28px rgba(0, 0, 0, 0.6), -10px -10px 28px rgba(255, 255, 255, 0.05)",
        "neomorph-inset": "inset 3px 3px 8px rgba(0, 0, 0, 0.5), inset -3px -3px 8px rgba(255, 255, 255, 0.03)",
        "neomorph-pressed": "inset 4px 4px 10px rgba(0, 0, 0, 0.6), inset -4px -4px 10px rgba(255, 255, 255, 0.04)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
        heading: ["var(--font-heading)", "Outfit", "Plus Jakarta Sans", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
