/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#b6e6c4",
          300: "#7dcda0",
          400: "#4ba87a",
          500: "#2d8a5e",
          600: "#236e4a",
          700: "#1b5639",
          800: "#15442d",
          900: "#0f3322",
        },
      },
    },
  },
  plugins: [],
};
