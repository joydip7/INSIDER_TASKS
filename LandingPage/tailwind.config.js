/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'picksell-bg': '#2b2c4c',
        'picksell-yellow': '#ffe267',
        'picksell-green': '#4ecba6',
        'picksell-red': '#ff6f61',
        'picksell-text': '#f2f2f2'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
