/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'page-bg': '#5a566b',
        'brand-dark': '#23212f',
        'brand-purple': '#7154cd',
        'brand-purple-hover': '#5d43b1',
        'input-bg': '#312e40',
        'input-border': '#454157',
        'text-gray': '#9b99a8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        logo: ['Michroma', 'sans-serif'], // Just matching a futuristic font for AMU logo
      },
    },
  },
  plugins: [],
}
