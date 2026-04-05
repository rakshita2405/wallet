/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Outfit', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#faf9f7',
          dark: '#09090b',
        },
        accent: {
          DEFAULT: '#db2777',
          soft: '#fdf2f8',
        },
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(0,0,0,0.04), 0 4px 16px -4px rgba(0,0,0,0.08)',
        'card-dark': '0 1px 0 0 rgba(255,255,255,0.04), inset 0 1px 0 0 rgba(255,255,255,0.04)',
        lift: '0 20px 50px -24px rgba(0,0,0,0.18)',
        ring: '0 0 0 1px rgba(0,0,0,0.06)',
      },
      keyframes: {
        chartIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'translateY(16px) scale(0.94)' },
          '70%': { opacity: '1', transform: 'translateY(-3px) scale(1.02)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        modalSheet: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        coinRun: {
          '0%': { transform: 'translateX(0) rotateY(0deg)' },
          '100%': { transform: 'translateX(52px) rotateY(360deg)' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        sectionReveal: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'chart-in': 'chartIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'pop-in': 'popIn 0.42s cubic-bezier(0.34, 1.3, 0.64, 1) forwards',
        'modal-sheet': 'modalSheet 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'coin-run': 'coinRun 1.15s linear infinite',
        'float-soft': 'floatSoft 3.5s ease-in-out infinite',
        shimmer: 'shimmer 2s ease-in-out infinite',
        'section-reveal': 'sectionReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
