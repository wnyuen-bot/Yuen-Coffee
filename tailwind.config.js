/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette — "Calm mornings" night-sky edition
        ink: {
          DEFAULT: "#0A1226", // deep night navy
          soft: "#101B36",
          line: "#1E2C4F",
        },
        gold: {
          DEFAULT: "#F0C244", // lemon / roast gold
          soft: "#F6D87E",
          deep: "#C79A2A",
        },
        cream: {
          DEFAULT: "#F2EFE9",
          muted: "#9FA8BD", // moonlit blue-gray
        },
        moon: {
          light: "#8FB2E0",
          mid: "#4E77B4",
          deep: "#243E6B",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        heading: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        body: ["Manrope", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 64px -32px rgba(0, 0, 0, 0.65)",
        card: "0 12px 40px -20px rgba(0, 0, 0, 0.55)",
        glow: "0 0 80px -20px rgba(240, 194, 68, 0.35)",
        moon: "0 -20px 120px -20px rgba(143, 178, 224, 0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
