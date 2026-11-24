/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FFF7FA',
          100: '#FCEAF1',
          200: '#F8D5E3',
          300: '#F2BBD0',
          400: '#ECC0D4',
        },
        rose: {
          50: '#FBEFF4',
          100: '#F6D9E6',
          200: '#EDB9CF',
          300: '#E9A4C2',
          400: '#D98AB1',
          500: '#C76B96',
          600: '#B05680',
          700: '#93466A',
          800: '#713A55',
          900: '#562E42',
        },
        lavender: {
          50: '#F6F3FD',
          100: '#EDE8FA',
          200: '#D6CBF0',
          300: '#B6A0DF',
          400: '#A48AD4',
          500: '#8E6FCB',
          600: '#7554B0',
          700: '#5C4190',
          800: '#473271',
          900: '#332552',
        },
        champagne: {
          50: '#FBF6EF',
          100: '#F5EAD6',
          200: '#EBD9B8',
          300: '#DEC59A',
        },
        mint: {
          100: '#DFF3EC',
          200: '#BFE7D8',
          300: '#92D6BA',
          500: '#5FB691',
          600: '#4A9978',
        },
        ink: {
          DEFAULT: '#38283B',
          500: '#6B5C6E',
          400: '#9A8C9E',
          300: '#BFB4C2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -8px rgba(199, 107, 150, 0.18)',
        'soft-lg': '0 12px 40px -12px rgba(199, 107, 150, 0.25)',
        card: '0 2px 12px -4px rgba(56, 40, 59, 0.08)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
