/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#070709',
          900: '#0C0C0F',
          850: '#111116',
          800: '#17171E',
          700: '#23232D',
        },
        pay: {
          400: '#2CE0B1',
          500: '#00C896',
          600: '#00A87E',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,200,150,0.22), 0 20px 60px -20px rgba(0,200,150,0.25)',
      },
    },
  },
  plugins: [],
}
