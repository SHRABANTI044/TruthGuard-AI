/** @type {import('tailwindcss').Config} */
const themes = {
  default: {
    primary: { DEFAULT: '#0B8F8A', light: '#0EA5A4', dark: '#075E57' },
    accent: '#06B6D4',
    surface: '#FFFFFF',
    bg: '#F7FAFC',
    text: '#071023',
    fake: '#EF4444',
    real: '#16A34A',
    suspicious: '#F59E0B',
    'hero-gradient': 'linear-gradient(90deg, #0EA5A4 0%, #06B6D4 100%)'
  },
  dark: {
    primary: { DEFAULT: '#6366F1', light: '#818CF8', dark: '#4F46E5' },
    accent: '#EC4899',
    surface: '#1F2937',
    bg: '#111827',
    text: '#F9FAFB',
    fake: '#EF4444',
    real: '#10B981',
    suspicious: '#F59E0B',
    'hero-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  vibrant: {
    primary: { DEFAULT: '#8B5CF6', light: '#A78BFA', dark: '#7C3AED' },
    accent: '#F59E0B',
    surface: '#FFFFFF',
    bg: '#FEF3C7',
    text: '#1F2937',
    fake: '#DC2626',
    real: '#059669',
    suspicious: '#EA580C',
    'hero-gradient': 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #F59E0B 100%)'
  },
  minimal: {
    primary: { DEFAULT: '#374151', light: '#4B5563', dark: '#1F2937' },
    accent: '#6B7280',
    surface: '#FFFFFF',
    bg: '#F9FAFB',
    text: '#111827',
    fake: '#EF4444',
    real: '#10B981',
    suspicious: '#F59E0B',
    'hero-gradient': 'linear-gradient(90deg, #374151 0%, #6B7280 100%)'
  },
  ocean: {
    primary: { DEFAULT: '#0891B2', light: '#0E7490', dark: '#164E63' },
    accent: '#0284C7',
    surface: '#FFFFFF',
    bg: '#F0FDFA',
    text: '#0F172A',
    fake: '#EF4444',
    real: '#059669',
    suspicious: '#F59E0B',
    'hero-gradient': 'linear-gradient(90deg, #0891B2 0%, #0284C7 100%)'
  },
  neon: {
    primary: { DEFAULT: '#00FFFF', light: '#7DD3FC', dark: '#0891B2' },
    accent: '#FF00FF',
    surface: '#0F0F23',
    bg: '#1A1A2E',
    text: '#E0E7FF',
    fake: '#FF0040',
    real: '#00FF88',
    suspicious: '#FFA500',
    'hero-gradient': 'linear-gradient(135deg, #00FFFF 0%, #FF00FF 50%, #8000FF 100%)'
  }
};

// Get current theme from environment or default
const currentTheme = process.env.TAILWIND_THEME || 'default';
const themeConfig = themes[currentTheme];

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: themeConfig.primary,
        accent: themeConfig.accent,
        surface: themeConfig.surface,
        bg: themeConfig.bg,
        text: themeConfig.text,
        fake: themeConfig.fake,
        real: themeConfig.real,
        suspicious: themeConfig.suspicious
      },
      backgroundImage: {
        'hero-gradient': themeConfig['hero-gradient']
      }
    },
  },
  plugins: [],
}
