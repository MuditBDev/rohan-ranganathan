/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F4F0',
          warm: '#ECEAE3',
          deep: '#E2DFD5',
        },
        ink: {
          DEFAULT: '#111110',
          muted: '#4A4945',
          faint: '#605E57',
        },
        screening: {
          DEFAULT: '#0D0D0C',
          elevated: '#171715',
        },
        oxide: '#993322',
        brass: '#C8A66F',
      },
      fontFamily: {
        display: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
