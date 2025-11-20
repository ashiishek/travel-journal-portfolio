module.exports = {
  content: ["./src/**/*.{html,ts,scss}"],
  theme: {
    extend: {
      colors: {
        parchment: '#F6EEDA',
        'vintage-blue': '#3B6B9A',
        'earth-olive': '#7A6A52',
        'postcard-red': '#B53A3A'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        handwritten: ['"Patrick Hand"', 'cursive'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        'stamp': '0 6px 18px rgba(13,12,11,0.12)'
      }
    }
  },
  plugins: []
};
