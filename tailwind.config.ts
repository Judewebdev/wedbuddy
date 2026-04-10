import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040810',
          900: '#060C17',
          800: '#090F1C',
          700: '#0D1626',
          600: '#122036',
          500: '#1A2E4A',
        },
        gold: {
          200: '#FFF0B3',
          300: '#FFDF8A',
          400: '#F5CC6A',
          500: '#E4B84D',
          600: '#C9943B',
          700: '#A8742A',
        },
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body:    ['var(--font-outfit)', 'sans-serif'],
      },
      screens: {
        xs: '390px',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease both',
        'pulse-dot': 'pulseDot 2s infinite',
        shimmer:     'shimmer 5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.3', transform: 'scale(0.7)' },
        },
        shimmer: {
          to: { backgroundPosition: '220% center' },
        },
      },
    },
  },
  plugins: [],
}

export default config
