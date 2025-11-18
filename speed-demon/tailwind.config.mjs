/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'policyme-blue': '#0066CC',
        'policyme-light': '#E6F2FF',
        'policyme-success': '#00A86B',
        'policyme-text': '#1A1A1A',
        'policyme-secondary': '#666666',
        'policyme-bg': '#F8FAFB',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}