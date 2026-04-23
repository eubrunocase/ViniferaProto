/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d9',
          300: '#f4a9ba',
          400: '#ec7794',
          500: '#d94f6d',
          600: '#b93153',
          700: '#9a2644',
          800: '#85243c',
          900: '#6f2337',
          950: '#4a0b1e',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#d4af37',
          500: '#b8860b',
          600: '#996515',
          700: '#805f1a',
          800: '#6b521e',
          900: '#594822',
          950: '#3d2b14',
        },
        ice: {
          50: '#ffffff',
          100: '#f8fafc',
          200: '#f1f5f9',
        }
      },
    },
  },
  plugins: [],
}