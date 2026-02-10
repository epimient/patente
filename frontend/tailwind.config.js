/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel light theme colors
        'pastel-light': {
          'primary': '#ffd1dc', // pastel pink
          'secondary': '#e0bbf8', // pastel purple
          'accent': '#b5ead7', // pastel mint
          'background': '#fefefe', // soft white
          'surface': '#ffffff', // card background
          'text': '#5a5a5a', // soft gray text
          'border': '#f0f0f0', // soft border
          'high-risk': '#ff9eb5', // pastel red for high risk
          'medium-risk': '#ffd966', // pastel yellow for medium risk
          'low-risk': '#a0e7e5', // pastel teal for low risk
        },
        // Pastel dark theme colors
        'pastel-dark': {
          'primary': '#cc9aa6', // darker pastel pink
          'secondary': '#b591bf', // darker pastel purple
          'accent': '#82c5a5', // darker pastel mint
          'background': '#2d2d2d', // dark gray background
          'surface': '#3d3d3d', // dark card surface
          'text': '#e0e0e0', // light gray text
          'border': '#555555', // dark border
          'high-risk': '#cc7c92', // darker pastel red for high risk
          'medium-risk': '#ccae52', // darker pastel yellow for medium risk
          'low-risk': '#7fb0a9', // darker pastel teal for low risk
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}