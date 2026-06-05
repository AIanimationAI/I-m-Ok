/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fbf6ef",
        oat: "#efe2d0",
        sage: "#8aa394",
        moss: "#587265",
        ink: "#26342e",
        rose: "#c7514c",
        blush: "#fff1ef",
        skysoft: "#e8f3f8"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(68, 48, 28, 0.13)"
      }
    }
  },
  plugins: []
};
