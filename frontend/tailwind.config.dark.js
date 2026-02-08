/** @type {import('tailwindcss').Config} */
// DARK THEME - Modern & Professional
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1',  // Indigo
          light: '#818CF8',
          dark: '#4F46E5'
        },
        accent: '#EC4899',      // Pink accent
        surface: '#1F2937',     // Dark gray
        bg: '#111827',          // Very dark
        text: '#F9FAFB',        // Light text
        fake: '#EF4444',        // Red
        real: '#10B981',        // Green
        suspicious: '#F59E0B'   // Orange
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }
    },
  },
  plugins: [],
}
