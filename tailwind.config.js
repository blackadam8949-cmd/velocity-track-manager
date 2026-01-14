/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        velocity: {
          green: '#00351b', // Dark Forest Green
          gold: '#d4af37', // Metallic Gold
          light: '#f5f5f5',
          dark: '#111111',
          accent: '#004d25'
        }
      },
      fontFamily: {
        sans: ['"Roboto Condensed"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}