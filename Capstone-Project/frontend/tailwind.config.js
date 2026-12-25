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
          deep: '#0D1B3E',
          DEFAULT: '#1B3C74',
          soft: '#274F94',
        },
        brand: {
          DEFAULT: '#0F68EA',
          hover: '#0B57C8',
          tint: '#EFF4FF',
          border: '#CFDCFA',
          muted: '#D3DEF3',
        },
        coral: '#F96D64',
        star: '#F0A93B',
      },
      boxShadow: {
        card: '0 8px 24px rgba(15, 23, 42, 0.06)',
        'card-lg': '0 24px 60px rgba(4, 12, 36, 0.32)',
        cta: '0 14px 28px rgba(27, 60, 116, 0.24)',
      },
    },
  },
  plugins: [],
};
