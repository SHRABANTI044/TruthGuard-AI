/** @type {import('tailwindcss').Config} */
// OCEAN THEME - Calm & Trustworthy
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0284C7',  // Sky blue
          light: '#38BDF8',
          dark: '#075985'
        },
        accent: '#06B6D4',      // Cyan
        surface: '#FFFFFF',
        bg: '#F0F9FF',          // Very light blue
        text: '#0C4A6E',
        fake: '#DC2626',
        real: '#059669',
        suspicious: '#D97706'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0284C7 0%, #06B6D4 50%, #14B8A6 100%)'
      }
    },
  },
  plugins: [],
}
