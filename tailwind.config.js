/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#05060a",
        ink: "#0b0d14",
        bone: "#ece8df",
        flare: "#ff5a1f",
        ember: "#ffb199",
        ion: "#8fd6ff",
        orange: {
          strong: "#ff5a1f",
          soft: "#ffb199",
        },
        dark: "#05060a",
      },
      fontFamily: {
        sans: ['"Geist"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      borderColor: {
        DEFAULT: "rgb(236 232 223 / .1)",
      },
      animation: {
        title: "title 1.1s cubic-bezier(.19,1,.22,1) both",
        "fade-in": "fade-in 1s cubic-bezier(.19,1,.22,1) both",
        "spin-slow": "spin 60s linear infinite",
        "spin-slower": "spin 110s linear infinite reverse",
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee 46s linear infinite reverse",
        blink: "blink 1.6s steps(2, start) infinite",
        corona: "corona 7s ease-in-out infinite",
      },
      keyframes: {
        title: {
          "0%": { opacity: 0, transform: "translate3d(0, 110%, 0) skewY(6deg)" },
          "100%": { opacity: 1, transform: "translate3d(0, 0, 0) skewY(0)" },
        },
        "fade-in": {
          "0%": { opacity: 0, transform: "translateY(24px)", filter: "blur(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          to: { visibility: "hidden" },
        },
        corona: {
          "0%, 100%": { opacity: ".75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};
