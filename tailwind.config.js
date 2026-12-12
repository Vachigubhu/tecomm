/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--fg)",
        muted: "var(--muted)",
        prism: "var(--accent-text)",
      },
      fontFamily: { sans: "var(--body)", display: "var(--display)", mono: "var(--mono)" },
    },
  },
  plugins: [],
};
