import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./store/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#002B7F",
        paper: "#FCD116",
        bone: "#FCD116",
        blue: "#002B7F",
        yellow: "#FCD116",
        red: "#CE1126",
        orange: "#CE1126",
        lime: "#FCD116",
        pink: "#CE1126",
        mint: "#002B7F",
        asphalt: "#002B7F"
      },
      boxShadow: {
        brutal: "6px 6px 0 #CE1126",
        "brutal-sm": "3px 3px 0 #CE1126",
        "brutal-lg": "10px 10px 0 #CE1126",
        glow: "0 0 30px rgba(252, 209, 22, 0.88)"
      },
      borderRadius: {
        brutal: "1.35rem",
        "brutal-lg": "2rem"
      },
      borderWidth: {
        3: "3px"
      },
      spacing: {
        13: "3.25rem"
      },
      fontFamily: {
        body: ["var(--font-body)"],
        display: ["var(--font-display)"]
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-8px) rotate(1deg)" }
        },
        pulseStar: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.16)", opacity: "0.72" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        floaty: "floaty 4s ease-in-out infinite",
        "pulse-star": "pulseStar 1.35s ease-in-out infinite",
        marquee: "marquee 16s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
