/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"Inter Tight"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#ECE8E0',
        sheet: '#F3F0EA',
        cream: '#E3DED4',
        ink: '#141414',
        muted: '#6D6A63',
        cobalt: '#1F3FB0',
        'cobalt-dark': '#162F87',
        vermilion: '#C4412B',
        sage: '#246348',
        ochre: '#8C5B12',
      },
    },
  },
  plugins: [],
};
