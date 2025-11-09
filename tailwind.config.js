
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#00FFFF", // Electric Blue
        "background-light": "#f5f7f8", // A light mode placeholder
        "background-dark": "#1A103C", // Deep Indigo
        "accent-green": "#39FF14", // Neon Green
        "accent-violet": "#8A2BE2", // Soft Violet
        "surface-dark": "#1f144a",
        "border-dark": "#2e2165",
        "text-primary": "#FFFFFF",
        "text-secondary": "#b3a5e9",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
