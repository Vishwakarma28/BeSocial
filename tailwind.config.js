/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#07010f',
        'bg-raised': '#0d041a',
        'bg-card': '#120724',
        'dark-purple': '#280644',
        'light-purple': '#ba84c9',
        cream: '#fcfaf2',
        text: '#fcfaf2',
        'text-muted': 'rgba(252, 250, 242, 0.65)',
        'text-dim': 'rgba(252, 250, 242, 0.4)',
        border: 'rgba(186, 132, 201, 0.18)',
        'border-subtle': 'rgba(255, 255, 255, 0.08)',
        accent: '#ba84c9',
        'accent-bright': '#c99be0',
        'accent-glow': 'rgba(186, 132, 201, 0.45)',
        mint: '#3ddc84',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', '"Arial Narrow"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        lg: '20px',
        xl: '28px',
        full: '9999px',
      },
      animation: {
        'blob': 'blob 14s infinite ease-in-out',
        'blob-reverse': 'blob-reverse 16s infinite ease-in-out',
        'breathe': 'breathe 4s infinite ease-in-out',
        'breathe-inner': 'breathe-inner 3s infinite ease-in-out',
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 7s ease-in-out infinite 2s',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.12)' },
          '66%': { transform: 'translate(-25px, 20px) scale(0.92)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'blob-reverse': {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-30px, 45px) scale(0.92)' },
          '66%': { transform: 'translate(25px, -20px) scale(1.1)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        breathe: {
          '0%, 100%': { 
            borderColor: 'rgba(186, 132, 201, 0.3)',
            boxShadow: '0 0 15px rgba(186, 132, 201, 0.15)' 
          },
          '50%': { 
            borderColor: 'rgba(186, 132, 201, 0.7)',
            boxShadow: '0 0 30px rgba(186, 132, 201, 0.35)' 
          },
        },
        'breathe-inner': {
          '0%, 100%': { textShadow: '0 0 0px rgba(186, 132, 201, 0)' },
          '50%': { textShadow: '0 0 25px rgba(186, 132, 201, 0.8)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(1.08)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      }
    },
  },
  plugins: [],
};
