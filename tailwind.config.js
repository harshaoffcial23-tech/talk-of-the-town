/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#050505",       // Deep charcoal black
          dark: "#0b0806",        // Rich espresso brown
          charcoal: "#121212",    // Sleek charcoal
          gold: "#d4af37",        // Warm gold accent
          goldLight: "#f3e5ab",   // Soft gold hover
          cream: "#fcfaf2",       // Soft cream typography
          amber: "#f5a623",       // Ambient amber lighting tones
          amberMuted: "rgba(245, 166, 35, 0.1)",
        }
      },
      fontFamily: {
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'fade-in-delayed': 'fadeIn 1.5s ease-out forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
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
        pulseGlow: {
          '0%, 100%': { opacity: '0.3', filter: 'blur(20px)' },
          '50%': { opacity: '0.6', filter: 'blur(35px)' },
        }
      }
    },
  },
  plugins: [],
}
