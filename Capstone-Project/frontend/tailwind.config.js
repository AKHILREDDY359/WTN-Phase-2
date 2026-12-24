/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        raised: 'var(--bg-raised)',
        fg: 'var(--text-fg)',
        'fg-2': 'var(--text-fg-2)',
        'fg-3': 'var(--text-fg-3)',
        edge: 'var(--border-edge)',
        'edge-active': 'var(--border-edge-active)',
        accent: {
          DEFAULT: '#4C4DAC',
          mid: '#696AAC',
          soft: '#A2A3E9',
        },
        success: '#22C55E',
      },
      boxShadow: {
        glow: '0 24px 80px -24px rgba(105, 106, 172, 0.35)',
        'glow-sm': '0 0 28px -6px rgba(105, 106, 172, 0.45)',
        'glow-btn': '0 0 24px -4px rgba(124, 125, 224, 0.55)',
      },
    },
  },
  plugins: [],
};
