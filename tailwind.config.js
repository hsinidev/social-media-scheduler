/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        social: {
          base: '#08070d',
          canvas: '#110f1c',
          card: '#1a162b',
          pink: '#ec4899',
          purple: '#8b5cf6',
          twitter: '#1d9bf0',
          linkedin: '#0a66c2',
          bluesky: '#38bdf8',
          border: '#28233f',
          text: '#faf5ff',
          muted: '#9ca3af',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
