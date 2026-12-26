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
          deep: '#0C2942',
          DEFAULT: '#123B5D',
          soft: '#176B87',
        },
        brand: {
          DEFAULT: '#176B87',
          hover: '#12566D',
          accent: '#20B8A5',
          'accent-hover': '#199B8B',
          tint: '#EAF4F7',
          border: '#C8E0E8',
          muted: '#D4ECF2',
        },
        coral: '#F96D64',
        star: '#F0A93B',
      },
      boxShadow: {
        card: '0 8px 24px rgba(18, 59, 93, 0.06)',
        'card-lg': '0 24px 60px rgba(12, 41, 66, 0.28)',
        cta: '0 14px 28px rgba(18, 59, 93, 0.22)',
      },
    },
  },
  plugins: [],
};
