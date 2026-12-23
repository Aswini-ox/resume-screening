/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        desk: {
          950: "#1A2129",
          900: "#212B35",
          800: "#2B3742",
          700: "#3B4A57",
          600: "#556475",
        },
        paper: {
          50: "#FBF8F2",
          100: "#F3EEE2",
          200: "#E8E0D0",
          300: "#D9CDB6",
        },
        ink: {
          900: "#2B2620",
          700: "#4A4437",
          500: "#7A7263",
          400: "#9B9384",
        },
        match: {
          high: "#1F6D4C",
          mid: "#C1852B",
          low: "#B5472F",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
