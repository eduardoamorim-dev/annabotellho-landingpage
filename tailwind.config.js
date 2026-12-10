/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F2F5EB', // creme
          leaf: '#D4E6C8', // verde claro de apoio
          green: '#2D5B4F', // verde médio
          dark: '#142823', // verde floresta
          accent: '#CC4B3F', // terracota: só em chamadas para ação
          gold: '#D4AF37',
        },
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '92rem',
      },
    },
  },
  plugins: [],
};
