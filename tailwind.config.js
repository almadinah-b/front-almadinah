/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app/**/*.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          brown: '#6B4833',
          red: '#E7180D',
        },
        primary: {
          black: '#000000',
          dark: '#DA9E19',
          medium: '#DBB536',
          light: '#FDF179',
          bright: '#FFD245',
        },
      },
    },
  },
  plugins: [],
}

