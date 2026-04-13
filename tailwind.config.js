/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#050505',
        'bg-secondary': '#0A0A0B',
        'gold-accent': '#D4AF37',
        'light-gold': '#F4E2A6',
        'dark-gold': '#8A7322',
        'cream-text': '#FDFBF7',
        'muted-text': '#A1A19A',
        'card-bg': '#0D0D0E',
        'border-subtle': 'rgba(212, 175, 55, 0.15)',
      },
      fontFamily: {
        'naskh': ['"Noto Naskh Arabic"', 'serif'],
        'sans-arabic': ['"Noto Sans Arabic"', 'sans-serif'],
        'cormorant': ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(212, 175, 55, 0.15)',
        'gold-heavy': '0 20px 50px -10px rgba(212, 175, 55, 0.25)',
      }
    },
  },
  plugins: [],
}
