/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(circle at 80% 50%, rgba(16,185,129,0.25), transparent 55%)'
      }
    },
  },
  plugins: [],
};
