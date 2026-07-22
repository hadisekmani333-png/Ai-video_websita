/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0B0D",
        panel: "#14161B",
        panel2: "#191C22",
        line: "#262A33",
        ink: "#EDEEF1",
        muted: "#8B8F98",
        violet: {
          DEFAULT: "#6E56F0",
          soft: "rgba(110,86,240,0.14)",
          dark: "#4A38B0",
        },
        gold: "#E3B341",
        green: "#4ADE80",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        xl2: "14px",
      },
    },
  },
  plugins: [],
};
