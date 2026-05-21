/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yellow: {
          DEFAULT: '#F2C94C',
          light: '#FEF6D6',
          dark: '#D4A600',
        },
        ink: '#111111',
        muted: '#888888',
        surface: '#F9F9F9',
        dark: {
          bg: '#0D0D0D',
          card: '#1A1A1A',
          border: '#2A2A2A',
          muted: '#666666',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
