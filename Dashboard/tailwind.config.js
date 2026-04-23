/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'finti-purple': '#6E38D5',
        'finti-purple-light': '#9B61E6',
        'finti-orange': '#FF7C54',
        'finti-teal': '#00E0C6',
        'finti-green': '#D1F5D3',
        'finti-gray': '#F5F6FA',
        'finti-text': '#2D3748',
        'finti-text-light': '#718096'
      }
    },
  },
  plugins: [],
}
