/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dbe4f2',
          200: '#b9cbe4',
          300: '#8ba7cf',
          400: '#5a7fb5',
          500: '#3a619b',
          600: '#2d4c80',
          700: '#273f6a',
          800: '#1e2f4e',
          900: '#15233a',
          950: '#0d1729',
        },
        brand: {
          50: '#eef4ff',
          100: '#dce7fd',
          200: '#c0d4fc',
          300: '#94b8f9',
          400: '#6191f4',
          500: '#3b6cee',
          600: '#2450e2',
          700: '#1d3ecf',
          800: '#1e35a8',
          900: '#1e3185',
          950: '#172052',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.04), 0 4px 16px rgba(16,24,40,0.06)',
        'card-lg': '0 4px 8px rgba(16,24,40,0.05), 0 12px 32px rgba(16,24,40,0.10)',
        pop: '0 8px 24px rgba(16,24,40,0.12)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'pop-success': {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '60%': { transform: 'scale(1.12)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'scale-in': 'scale-in 0.25s ease-out both',
        'toast-in': 'toast-in 0.3s cubic-bezier(0.21, 1.02, 0.73, 1) both',
        'pop-success': 'pop-success 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
      },
    },
  },
  plugins: [],
}
