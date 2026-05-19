/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: '#03050a',
        surface: '#080d14',
        'surface-raised': '#0d1520',
        muted: '#4a6a8a',
      },
    },
  },
  plugins: [],
}
