/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Outfit", "sans-serif"],
        viral: ["Anton", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          primary: "#0A0A0A",
          secondary: "#1A1A1A",
          accent: "#F27D26",
          'accent-soft': "rgba(242, 125, 38, 0.1)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F9E29C",
        },
        ink: "#0A0A0A",
        paper: "#F5F5F4",
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.03)",
          border: "rgba(255, 255, 255, 0.08)",
        }
      }
    },
  },
  plugins: [],
}
