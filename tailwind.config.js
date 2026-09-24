/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["Plus Jakarta Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono:    ["Fira Code", "monospace"],
      },
      colors: {
        primary: { DEFAULT: "#3B82F6", light: "#60A5FA", lighter: "#93C5FD" },
        accent:  { DEFAULT: "#06B6D4", light: "#22D3EE" },
        dark:    { 1: "#050714", 2: "#080B1A", 3: "#0C1022" },
      },
    },
  },
  plugins: [],
};
