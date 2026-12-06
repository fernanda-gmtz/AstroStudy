/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#0B0F19',
          900: '#101726',
          800: '#16203A',
          700: '#1E2B4D',
        },
        astro: {
          purple: '#8B5CF6',
          cyan: '#06B6D4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(6, 182, 212, 0.08), inset 0 1px 0 0 rgba(255,255,255,0.06)',
        'glow-purple': '0 0 24px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 24px rgba(6, 182, 212, 0.35)',
      },
      keyframes: {
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
        'sparkle-out': {
          '0%': { transform: 'scale(0.4) rotate(0deg)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'scale(1.1) rotate(90deg)', opacity: '0' },
        },
        'zzz-rise': {
          '0%': { transform: 'translate(0, 0) scale(0.6)', opacity: '0' },
          '30%': { opacity: '0.9' },
          '100%': { transform: 'translate(18px, -34px) scale(1.15)', opacity: '0' },
        },
        'chew': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.92)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        'float-soft': 'float-soft 4s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'sparkle-out': 'sparkle-out 1.6s ease-out infinite',
        'zzz-rise': 'zzz-rise 2.6s ease-out infinite',
        'chew': 'chew 0.6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
