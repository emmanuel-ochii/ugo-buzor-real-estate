/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1A3C8F',
          accent: '#1E90FF',
          dark: '#1C1C1C',
          gold: '#F5A623',
          footer: '#0D1B4B',
          light: '#F0F4FF'
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 35px rgba(26, 60, 143, 0.12)'
      }
    }
  },
  plugins: []
}
