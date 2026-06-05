export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#111118',
        surfaceSoft: '#151526',
        card: '#1C1C28',
        accent: '#7C3AED',
        accentSoft: '#8B5CF6',
        accent2: '#2563EB',
        textPrimary: '#F8F8FF',
        textSecondary: '#8B8BA7',
        iosBorder: 'rgba(255,255,255,0.08)'
      },
      boxShadow: {
        glow: '0 20px 70px rgba(124, 58, 237, 0.18)',
        soft: '0 24px 50px rgba(15, 23, 42, 0.18)'
      },
      borderRadius: {
        xl: '1.5rem',
        '4xl': '2rem'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
