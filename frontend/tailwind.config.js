/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#10b981',
        success: '#4CAF50',
        warning: '#FF9800',
        danger: '#F44336',
        background: '#F5F7FA',
        textDark: '#2C3E50',
      },
    },
  },
  plugins: [],
}
