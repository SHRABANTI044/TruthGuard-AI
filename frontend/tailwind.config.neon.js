/** @type {import('tailwindcss').Config} */
// NEON THEME - Futuristic & Eye-catching
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00FFFF',  // Electric cyan
          light: '#7DD3FC',
          dark: '#0891B2'
        },
        accent: '#FF00FF',      // Magenta
        surface: '#0F0F23',     // Dark blue-black
        bg: '#1A1A2E',          // Dark navy
        text: '#E0E7FF',        // Light blue-white
        fake: '#FF0040',        // Neon red
        real: '#00FF88',        // Neon green
        suspicious: '#FFA500'   // Neon orange
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #00FFFF 0%, #FF00FF 50%, #8000FF 100%)'
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 255, 0.5)',
        'neon-pink': '0 0 20px rgba(255, 0, 255, 0.5)',
        'neon-purple': '0 0 20px rgba(128, 0, 255, 0.5)'
      }
    },
  },
  plugins: [],
}
