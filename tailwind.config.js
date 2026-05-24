/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
      colors: {
        // Dusty Sage palette
        sage: {
          50:  '#fceee9', // cream
          100: '#f8d3c5', // blush/peach
          200: '#dde6d5', // pale sage
          300: '#c4d4bb', // mid-pale sage
          400: '#a3b899', // medium sage
          500: '#8aa487', // mid sage
          600: '#667b68', // deep sage (primary)
          700: '#4e5e50', // dark sage
          800: '#364039', // very dark sage
          900: '#1e2420', // near black sage
          950: '#111714', // darkest
        },
        blush: '#f8d3c5',
        cream: '#fceee9',
        'pale-sage': '#dde6d5',
        'mid-sage': '#a3b899',
        'deep-sage': '#667b68',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
};
