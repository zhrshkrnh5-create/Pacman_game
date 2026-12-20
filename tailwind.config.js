/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3ED',
        ivory: '#FAF8F3',
        terracotta: '#A95638',
        rust: '#87452F',
        brown: '#6B4938',
        beige: '#D8C8B6',
        taupe: '#A99A89',
        charcoal: '#27231F',
      },
      fontFamily: {
        display: ['Vazirmatn', 'Tahoma', 'sans-serif'],
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.18em',
      },
      borderRadius: {
        soft: '20px',
        card: '26px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 18px 40px -24px rgba(39, 35, 31, 0.35)',
        float: '0 24px 60px -28px rgba(39, 35, 31, 0.45)',
        card: '0 2px 10px -4px rgba(107, 73, 56, 0.18)',
      },
      maxWidth: {
        shell: '1280px',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-end': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'slide-in': 'slide-in 0.45s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'slide-in-end': 'slide-in-end 0.45s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'fade-in': 'fade-in 0.3s ease both',
      },
    },
  },
  plugins: [],
}
