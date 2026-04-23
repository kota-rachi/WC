/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: {
          '400': '#a8d4ff',
          '500': '#7fbfff',
          '600': '#5aadef',
          '700': '#3a8fd9',
          '800': '#2a70b8',
        },
      },
      fontFamily: {
        sans: [
          'Trade Gothic',
          'Trade Gothic LT',
          'Trade Gothic Next',
          'TradeGothic',
          'Trade Gothic Std',
          'Inter',
          'Noto Sans JP',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'Apple Color Emoji',
          'Segoe UI Emoji',
        ],
      },
    },
  },
  plugins: [],
}
