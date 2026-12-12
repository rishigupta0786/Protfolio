/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#06060b",
        secondary: "#9a98b4",
        tertiary: "#0e0d1a",
        ink: "#f4f3ff",
        violet: { glow: "#8b5cf6" },
        cyan: { glow: "#22d3ee" },
        pink: { glow: "#f472b6" },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      screens: { xs: "450px" },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(60px,-40px) scale(1.15)" },
          "66%": { transform: "translate(-50px,40px) scale(0.9)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
        spin360: { to: { transform: "rotate(360deg)" } },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: 1 },
          "70%": { transform: "translateY(14px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 0 },
        },
        ping2: {
          "75%,100%": { transform: "scale(2.4)", opacity: 0 },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-reverse": "marquee-reverse 44s linear infinite",
        float: "float 6s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        "spin-slow": "spin360 8s linear infinite",
        "scroll-dot": "scroll-dot 1.8s ease-in-out infinite",
        ping2: "ping2 1.6s cubic-bezier(0,0,.2,1) infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/aspect-ratio")],
};
