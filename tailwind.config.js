/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      animation: {
        marquee: 'marquee 25s linear infinite',
        marquee2: 'marquee2 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      fontFamily:{
        open_sans: ['Open Sans', "sans-serif"],
        Orbitron:['Orbitron', "sans-serif"],
        Plus_Jakarta_Sans:['Plus Jakarta Sans', "sans-serif"],
        poppins: ['Poppins', "sans-serif"],
      }
    },
  },
  plugins: [],
}