import containerQueries from '@tailwindcss/container-queries';
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f5f1ff',
          100: '#ece4ff',
          200: '#dccdff',
          300: '#c2a6ff',
          400: '#a177ff',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#2e1065',
        },
        ink: { DEFAULT: '#1c1830', soft: '#4b4763', muted: '#8a86a0' },
        night: { 900: '#0f0b1f', 800: '#17112e', 700: '#1e1838', 600: '#272043', 500: '#332a55' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 18, 70, .04), 0 8px 24px rgba(76, 46, 160, .07)',
        panel: '0 20px 60px rgba(30, 10, 80, .28)',
        glow: '0 10px 30px rgba(124, 58, 237, .35)',
      },
      borderRadius: { xl2: '1.125rem' },
    },
  },
  plugins: [containerQueries],
};
