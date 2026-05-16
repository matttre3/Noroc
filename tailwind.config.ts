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
        ink: "#101010",
        paper: "#fff8ea",
        bone: "#f7edda",
        blue: "#1d6dff",
        yellow: "#ffd83d",
        orange: "#ff7a1a",
        lime: "#b8ff35",
        pink: "#ff4eb8",
        mint: "#73ffd4",
        asphalt: "#282828"
      },
      boxShadow: {
        brutal: "6px 6px 0 #101010",
        "brutal-sm": "3px 3px 0 #101010",
        "brutal-lg": "10px 10px 0 #101010",
        glow: "0 0 30px rgba(255, 216, 61, 0.75)"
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
