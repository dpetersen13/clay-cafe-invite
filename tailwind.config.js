/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F7F1E8',
        clay: {
          DEFAULT: '#C66B4B',
          dark: '#A55234',
          light: '#E58F72',
          soft: '#F4DDD4',
        },
        sage: {
          DEFAULT: '#788B70',
          dark: '#586A51',
          light: '#A2B59B',
          soft: '#DFE7DD',
        },
        earth: {
          DEFAULT: '#29231F',
          muted: '#665C54',
          light: '#8C8279',
        },
        ochre: {
          DEFAULT: '#DCA03B',
          dark: '#B88022',
          light: '#F4CF86',
          soft: '#FBF0D8',
        },
        dustyBlue: {
          DEFAULT: '#6B8BA4',
          dark: '#4C6C85',
          light: '#9AB4C8',
          soft: '#DCE7EE',
        },
        cream: {
          DEFAULT: '#EFE6D8',
          light: '#FAF6EF',
          card: '#FFFFFF',
        },
        lavender: {
          DEFAULT: '#9C8EB9',
          dark: '#7A6B98',
          light: '#C4BAD9',
          soft: '#ECE8F4',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'DM Serif Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        handwritten: ['Caveat', 'cursive'],
      },
      boxShadow: {
        'tactile': '0 4px 14px 0 rgba(41, 35, 31, 0.08)',
        'tactile-lg': '0 12px 30px -4px rgba(41, 35, 31, 0.12)',
        'tactile-card': '0 2px 0 0 rgba(41, 35, 31, 0.06), 0 8px 24px -2px rgba(41, 35, 31, 0.07)',
        'tactile-pressed': '0 1px 2px 0 rgba(41, 35, 31, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1.5deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(6px) rotate(-1.5deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        splash: {
          '0%': { transform: 'scale(0.8)', opacity: '0.4' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'float-reverse': 'float-reverse 4.5s ease-in-out infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
        splash: 'splash 0.35s ease-out forwards',
      }
    },
  },
  plugins: [],
}
