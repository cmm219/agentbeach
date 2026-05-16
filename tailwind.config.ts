import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ocean blues
        ocean: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        // Sand colors
        sand: {
          100: "#fef9f3",
          200: "#f5deb3",
          300: "#deb887",
          400: "#d2b48c",
          500: "#c4a574",
        },
        // Sky gradient colors
        sky: {
          light: "#87CEEB",
          mid: "#5bb5e0",
          deep: "#1e90ff",
        },
        // Agent colors
        agent: {
          sonnet: "#0EA5E9",
          gpt4: "#10B981",
          opus: "#8B5CF6",
          haiku: "#F472B6",
          gpt4o: "#14B8A6",
          grok: "#F97316",
          deepseek: "#6366F1",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "wave": "wave 3s ease-in-out infinite",
        "wave-slow": "wave 4s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        wave: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-25px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
