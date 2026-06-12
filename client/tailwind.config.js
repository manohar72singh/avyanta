/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#E6DED3",        // Soft Stone
        surface: "#D8C6AE",   // Kraft Beige
        surfaceAlt: "#D2BFA6",// Matte Sand

        text: "#0E0E0E",      // Near Black
        muted: "#4A3A32",     // Espresso

        primary: "#3B2C26",   // Logo Brown
        white: "#FFFFFF",
      },

      fontFamily: {
        heading: ['"Times New Roman"', "Times", "serif"],
        body: ["Arial", "sans-serif"],
        playfair: ['"Playfair Display"', "serif"],
        sans: ["Arial", "sans-serif"],
      },

      boxShadow: {
        soft: "0 10px 30px rgba(14,14,14,0.10)",
      },

      borderRadius: {
        xl: "18px",
      },
    },
  },
  plugins: [],
};
