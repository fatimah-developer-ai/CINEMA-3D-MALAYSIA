/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0b', charcoal: '#16161a', panel: '#1d1d22',
        crimson: { DEFAULT: '#b30d1f', dark: '#7d0716', light: '#e11d2e' },
        gold: { DEFAULT: '#d4af37', light: '#f0d36b' },
      },
      fontFamily: { display: ['"Playfair Display"', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
