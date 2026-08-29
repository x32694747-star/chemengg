/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#131314',
          surface: '#1e1e1f',
          surfaceVariant: '#28292a',
          hover: '#2e2f31',
          border: '#3c4043',
          accent: '#a8c7fa',
          accentHover: '#7cacf8',
          textMuted: '#9aa0a6',
          textMain: '#e3e3e3'
        }
      },
      fontFamily: {
        sans: ['Google Sans', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace']
      }
    },
  },
  plugins: [],
};
