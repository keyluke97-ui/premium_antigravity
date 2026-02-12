/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#01DF82", // Camfit Green
        background: "#111827", // Gray 900
        surface: "#1F2937", // Gray 800
        text: "#F9FAFB", // Gray 50
        secondary: {
          blue: "#1975FF",
          lime: "#C9FF00",
          purple: "#727CF5",
          red: "#FF383C"
        }
      },
      fontFamily: {
        sans: ['Pretendard', 'exp-pretendard', 'sans-serif'], // Added Pretendard
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}
