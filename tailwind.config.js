/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070b12',
        cloud: '#7ab8ff',
        cyan: '#66d8df',
      },
    },
  },
  plugins: [],
}
