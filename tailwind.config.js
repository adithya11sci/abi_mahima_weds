/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: {
          50: '#FBF1F3',
          100: '#F4DCE2',
          300: '#C9798F',
          500: '#8E2443',
          600: '#7A1D3A',
          700: '#621530',
          800: '#4A0F25',
          900: '#2E0817',
        },
        gold: {
          100: '#F6ECD9',
          200: '#EBD7B1',
          300: '#DEC08A',
          400: '#CFA96A',
          500: '#B88F4E',
          600: '#94703A',
        },
        ivory: {
          50: '#FFFDF9',
          100: '#FBF6EE',
          200: '#F3EADB',
        },
        blush: {
          100: '#FBEDEA',
          200: '#F4D6D2',
          300: '#E9B7B1',
        },
        forest: {
          500: '#2F5641',
          700: '#1F3B2D',
          900: '#12241B',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Cormorant Garamond"', 'cursive'],
        hand: ['Caveat', '"Comic Sans MS"', 'cursive'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.32em',
      },
      boxShadow: {
        luxe: '0 30px 60px -30px rgba(46, 8, 23, 0.45)',
        glow: '0 0 0 1px rgba(207,169,106,.35), 0 20px 50px -20px rgba(207,169,106,.55)',
      },
      keyframes: {
        fall: {
          '0%': { transform: 'translate3d(0,-10vh,0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate3d(var(--drift),110vh,0) rotate(var(--spin))', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(.4)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        flicker: {
          '0%, 100%': { transform: 'scale(1, 1) skewX(0deg)' },
          '25%': { transform: 'scale(0.92, 1.08) skewX(-3deg)' },
          '50%': { transform: 'scale(1.05, 0.94) skewX(2deg)' },
          '75%': { transform: 'scale(0.96, 1.05) skewX(-1deg)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
      },
      animation: {
        sway: 'sway 3.2s ease-in-out var(--delay, 0s) infinite',
        flicker: 'flicker 0.9s ease-in-out var(--delay, 0s) infinite',
        glow: 'glow 1.8s ease-in-out var(--delay, 0s) infinite',
        bob: 'bob 3.5s ease-in-out var(--delay, 0s) infinite',
        fall: 'fall var(--dur) linear var(--delay) infinite',
        twinkle: 'twinkle var(--dur) ease-in-out var(--delay) infinite',
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
};
