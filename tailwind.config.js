export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Torii gate vermilion red
        torii: {
          50: '#fef3f2',
          100: '#fee4e2',
          200: '#ffcdc7',
          300: '#fdaa9f',
          400: '#f97d6a',
          500: '#ef5a3c',
          600: '#d64541',
          700: '#b33528',
          800: '#942f25',
          900: '#7b2d25',
        },
        // Tatami/cream warm beige
        tatami: {
          50: '#fdfbf7',
          100: '#f9f5eb',
          200: '#f3e9d4',
          300: '#e8d4b4',
          400: '#dbb88e',
          500: '#d0a06f',
          600: '#c18858',
          700: '#a46f49',
          800: '#865b40',
          900: '#6d4b37',
        },
        // Dark wood brown
        wood: {
          50: '#f8f6f4',
          100: '#eeebe6',
          200: '#ddd5cc',
          300: '#c8b9ab',
          400: '#b29888',
          500: '#a3806d',
          600: '#966f5f',
          700: '#7d5a4f',
          800: '#674b44',
          900: '#4a3728',
          950: '#2d1f18',
        },
        // Lantern warm gold
        lantern: {
          50: '#fffbeb',
          100: '#fff4c6',
          200: '#ffe788',
          300: '#ffd54a',
          400: '#ffc220',
          500: '#f9a007',
          600: '#dd7802',
          700: '#b75406',
          800: '#94410c',
          900: '#7a360d',
        },
      },
      fontFamily: {
        display: ['"Noto Serif JP"', 'Georgia', 'serif'],
        body: ['system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'lantern-glow': 'lanternGlow 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        lanternGlow: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
