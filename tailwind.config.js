/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F2EA',
        parchment: '#EFE9DD',
        vellum: '#E6DEC8',
        ink: '#181615',
        stone: '#5A534A',
        pine: '#1B4D3E',
        'pine-soft': '#E3EDE9',
        crimson: '#8C3B2B',
        'crimson-soft': '#F5E7E3',
      },
      fontFamily: {
        serif: ['"Newsreader"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
