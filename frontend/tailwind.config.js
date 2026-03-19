/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {    
      colors: {
        background: '#0f1419',
        glass: {
          bg: 'rgba(26, 32, 44, 0.7)',
          border: 'rgba(124, 58, 237, 0.2)'
        },
        brand: {
          violet: '#7c3aed',
          indigo: '#4f46e5',
          cyan: '#06b6d4'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Plus Jakarta Sans', 'sans-serif']
      }
    },
  },
  plugins: [],
}
