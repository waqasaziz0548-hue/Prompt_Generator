/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#080B14',
        secondary: '#101626',
        surface: '#151C2E',
        surfaceHover: '#1B243B',
        primary: {
          DEFAULT: '#7C5CFC',
          hover: '#6B47F5',
          glow: 'rgba(124, 92, 252, 0.25)',
        },
        accent: '#4F9CF9',
        highlight: '#A78BFA',
        border: '#273149',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        textMuted: '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px -4px rgba(124, 92, 252, 0.35)',
        card: '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
