/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Mulish"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        navy: {
          deep: '#042F2E',
          DEFAULT: '#064E3B',
          soft: '#065F46',
        },
        brand: {
          DEFAULT: '#0D9488',
          hover: '#0F766E',
          tint: '#F0FDFA',
          border: '#B8ECE4',
          muted: '#CCFBF1',
        },
        coral: '#F96D64',
        star: '#F0A93B',
      },
      boxShadow: {
        card: '0 8px 24px rgba(4, 47, 46, 0.06)',
        'card-lg': '0 24px 60px rgba(4, 47, 46, 0.30)',
        cta: '0 14px 28px rgba(6, 78, 59, 0.24)',
      },
    },
  },
  plugins: [],
};
