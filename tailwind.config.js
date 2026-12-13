/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#07080B',
          900: '#0B0D12',
          850: '#10131A',
          800: '#151923',
          700: '#1E2433',
        },
        signal: {
          crimson: '#FF2E5B',
          coral: '#FF5E6C',
          mint: '#2EE6A6',
          lime: '#B8FF4B',
          cobalt: '#3B6BFF',
        },
      },
      boxShadow: {
        'crimson-glow': '0 0 32px rgba(255, 46, 91, 0.38)',
        'mint-glow': '0 0 32px rgba(46, 230, 166, 0.28)',
        'cobalt-glow': '0 0 32px rgba(59, 107, 255, 0.30)',
      },
    },
  },
  plugins: [],
};
