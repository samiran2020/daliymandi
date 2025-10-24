/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      Secondary:'#FFECDC',
      Darktext:'#1E1E1E',
      Lightgrey:'#F0F0F0',
      white:'#fff',
      lightOrange:'#F7931E',
      darkOrange:'#ED6A11',
    },
  },
  plugins: [],
};
