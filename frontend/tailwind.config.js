/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          bg: '#0B0C10',
          surface: '#111216',
          border: '#D4AF37',
          accent: '#D4AF37',
          danger: '#8A0303',
          warning: '#D4AF37',
          success: '#043927',
        },
        deco: {
          gold: '#D4AF37',
          'gold-dark': '#AA861A',
          'gold-light': '#F3E5AB',
          obsidian: '#0B0C10',
          charcoal: '#111216',
          emerald: '#043927',
          ruby: '#8A0303',
          teal: '#13505B',
          slate: '#1f2833',
          chalk: '#e0e0e0',
        }
      },
      fontFamily: {
        sans: ['Jost', 'sans-serif'],
        serif: ['Cinzel', 'serif'],
      },
      boxShadow: {
        'deco': '4px 4px 0px 0px #D4AF37',
        'deco-sm': '3px 3px 0px 0px #D4AF37',
        'deco-lg': '8px 8px 0px 0px #D4AF37',
        'deco-ruby': '4px 4px 0px 0px #8A0303',
        'deco-emerald': '4px 4px 0px 0px #043927',
      },
      animation: {
        'deco-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(212, 175, 55, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)' },
        },
      },
    },
  },
  plugins: [
    require('tailwind-clip-path')
  ],
}
