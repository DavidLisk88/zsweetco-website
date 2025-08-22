/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f0ecdd",     // main background
        blush: "#f0ebe9",     // soft section background
        chocolate: "#5a3721", // headings & buttons
        offwhite: "#f3efed",  // cards/containers
      },
    },
  },
  plugins: [],
}
