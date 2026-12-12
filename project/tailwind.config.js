/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EE',
        sand: {
          DEFAULT: '#E7DCC9',
          light: '#F1EADD',
        },
        forest: {
          DEFAULT: '#2F5D50',
          light: '#3E7565',
          dark: '#234439',
        },
        clay: '#C25E4C',
        ink: '#1E2A26',
      },
      fontFamily: {
        sans: ['Manrope', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
