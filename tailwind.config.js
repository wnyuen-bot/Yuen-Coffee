/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette
        ink: {
          DEFAULT: "#0B0B0F",
          soft: "#14141B",
          line: "#232330",
        },
        gold: {
          DEFAULT: "#C9A84C",
          soft: "#E4CD8F",
          deep: "#A98B3D",
        },
        cream: {
          DEFAULT: "#F5F0E6",
          muted: "#A8A296",
        },
      },
      fontFamily: {
        heading: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        body: ["Manrope", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 64px -32px rgba(0, 0, 0, 0.65)",
        card: "0 12px 40px -20px rgba(0, 0, 0, 0.55)",
        glow: "0 0 80px -20px rgba(201, 168, 76, 0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
