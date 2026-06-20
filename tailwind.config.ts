import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        "navy-950": "#0B1220",
        "navy-900": "#101A2E",
        "navy-800": "#16223B",
        "slate-600": "#475569",
        "red-600": "#DC2626",
        "red-700": "#B91C1C",
        "red-glow": "rgba(220,38,38,0.10)",
        "body-copy": "#E5E9F0",
        "light-surface": "#F8FAFC",
        "gray-50": "#F8FAFC",
        "gray-200": "#E2E8F0",
        "gold-400": "#D4AF37",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 0.75rem)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 0.375rem)",
        sm: "calc(var(--radius) - 0.75rem)",
      },
      boxShadow: {
        "red-soft": "0 18px 45px rgba(220, 38, 38, 0.15)",
        "glass-soft": "0 22px 70px rgba(4, 8, 18, 0.38)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
