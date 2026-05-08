/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blue:       '#254396',
        'blue-mid': '#3B5AA5',
        'blue-light':'#3F73EB',
        plum:       '#965A74',
        pink:       '#FDEFF5',
        'off-white':'#F8F8F8',
        dark:       '#2B2F32',
        grey:       '#3B3B3B',
        neon:       '#39FF6A',
      },
      fontFamily: {
        title: ['"Barlow Condensed"', 'sans-serif'],
        body:  ['"Noto Serif"', 'serif'],
        mono:  ['"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
}
