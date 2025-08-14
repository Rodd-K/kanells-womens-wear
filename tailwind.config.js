/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#ef476f",
          dark: "#d93a60",
        },
        accent: {
          DEFAULT: "#ffd166",
        }
      }
    },
  },
  plugins: [],
}
