/** @type {import('tailwindcss').Config} */
// VIBRANT THEME - Colorful & Eye-catching
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B5CF6',  // Purple
          light: '#A78BFA',
          dark: '#7C3AED'
        },
        accent: '#F59E0B',      // Amber
        surface: '#FFFFFF',
        bg: '#FEF3C7',          // Light yellow
        text: '#1F2937',
        fake: '#DC2626',        // Bright red
        real: '#059669',        // Emerald
        suspicious: '#EA580C'   // Orange-red
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #F59E0B 100%)'
      }
    },
  },
  plugins: [],
}
