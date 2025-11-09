/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#007fff",
        "background-light": "#f5f7f8",
        "background-dark": "#0f1923",
        "deep-purple": "#1A103C",
        "bright-blue": "#00BFFF",
        "purple-accent": "#8A2BE2",
        "neon-green": "#39FF14",
        "gradient-from": "#1A103C",
        "gradient-to": "#251854",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "sans": ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
