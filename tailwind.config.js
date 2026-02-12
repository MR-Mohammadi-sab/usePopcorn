/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: " #6741d9",
        primaryLight: "#7950f2",
        text: "#dee2e6",
        textDark: "#adb5bd",
        background100: "#343a40",
        background500: "#2b3035",
        background900: "#212529",
        red12: "#fa5252",
        redDark: "#e03131",
      },
    },
  },
  plugins: [],
};
