/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        pane: '#F2F2F0',
        paneDark: '#E8E8E5',
        surface: '#FFFFFF',
        rule: '#DEDEDA',
        ruleDark: '#111111',
        ink: '#0E0E0E',
        muted: '#5C5C57',
        obsidian: '#0E0E0E',
        emeraldDot: '#10B981',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
