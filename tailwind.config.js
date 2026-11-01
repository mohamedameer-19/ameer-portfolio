/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#050505",
          surface: "#0D0D0D",
          card: "#121212",
          border: "rgba(255, 255, 255, 0.08)"
        },
        cream: {
          DEFAULT: "#F1E9DF",
          dark: "#E3DACB",
          light: "#F7F2EC"
        },
        gold: {
          DEFAULT: "#C9B47D",
          light: "#DFC692",
          dark: "#9E8B57",
          muted: "rgba(201, 180, 125, 0.2)"
        }
      },
      fontFamily: {
        headline: ['"Bebas Neue"', '"Anton"', '"Big Shoulders Display"', 'sans-serif'],
        display: ['"Big Shoulders Display"', '"Bebas Neue"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        signature: ['"Caveat"', '"Reenie Beanie"', 'cursive'],
        editorial: ['"Playfair Display"', 'serif']
      }
    },
  },
  plugins: [],
}
