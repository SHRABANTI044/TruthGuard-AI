/** @type {import('tailwindcss').Config} */
// MINIMAL THEME - Clean & Professional
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F172A',  // Slate dark
          light: '#334155',
          dark: '#020617'
        },
        accent: '#3B82F6',      // Blue
        surface: '#FFFFFF',
        bg: '#F8FAFC',          // Very light gray
        text: '#0F172A',
        fake: '#DC2626',
        real: '#16A34A',
        suspicious: '#CA8A04'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg, #0F172A 0%, #1E293B 100%)'
      }
    },
  },
  plugins: [],
}
