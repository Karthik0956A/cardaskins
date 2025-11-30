/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        unity: {
          primary: '#6366f1',
          secondary: '#8b5cf6',
          accent: '#ec4899',
          blue: '#60a5fa',
          purple: '#a78bfa',
          dark: '#0a0a0a',
          darker: '#050505'
        },
        gold: {
          DEFAULT: '#FFD700',
          light: '#FFED4E',
          dark: '#B8860B',
          bold: '#FFA500',
          accent: '#FFC107'
        },
        cardano: {
          blue: '#0033AD',
          lightblue: '#1E88E5',
          dark: '#0B0E14',
          darker: '#070A0E'
        },
        dark: {
          DEFAULT: '#000000',
          bg: '#0a0a0a',
          card: '#0A0A0A',
          border: '#1A1A1A'
        },
        grey: {
          tint: 'rgba(128, 128, 128, 0.2)',
          tint50: 'rgba(128, 128, 128, 0.5)',
          tint80: 'rgba(128, 128, 128, 0.8)',
          light: '#808080',
          dark: '#404040'
        },
        steam: {
          dark: '#1b2838',
          darker: '#16202d',
          border: '#444444',
          text: '#c7d5e0',
          accent: '#66c0f4'
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient': 'linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #16213e 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
      },
      animation: {
        'pulse-neon': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 3s linear infinite',
        'glow-gold': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'gradient': 'gradient 15s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
}
