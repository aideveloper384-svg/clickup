/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/index.html"],
  theme: {
    extend: {
      fontFamily: {
        frances: ["Fraunces", "serif"],
        urbanist:["Urbanist", "sans-serif"],
        hand:["Handlee", "cursive"],
      },
      backgroundImage: {
        'main': "url('/src/images/desktop/image-header.jpg')",
      },
      screens: {
        'xs': '900px',   // custom media query at 480px
        
      },
    },
    
  },
  plugins: [],
  
}

