// tailwind.config.js - FIXED for App Router
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}" // Keep for legacy support
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: 'rgba(251, 191, 36, 0.05)',
          100: 'rgba(251, 191, 36, 0.1)',
          200: 'rgba(251, 191, 36, 0.2)',
          300: 'rgba(251, 191, 36, 0.3)',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Roboto Mono"', 'monospace']
      },
      animation: {
        'glitch': 'glitch 0.2s infinite',
        'scramble': 'scramble 0.03s infinite',
        'dash': 'dash 8s linear infinite',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-1px, 1px)' },
          '40%': { transform: 'translate(-1px, -1px)' },
          '60%': { transform: 'translate(1px, 1px)' },
          '80%': { transform: 'translate(1px, -1px)' },
          '100%': { transform: 'translate(0)' }
        },
        scramble: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        },
        dash: {
          '0%': { strokeDashoffset: '1600' },
          '100%': { strokeDashoffset: '0' }
        }
      }
    }
  },
  plugins: []
}
