/** @type {import('tailwindcss').Config} */
import flowbite from "flowbite-react/tailwind";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", flowbite.content()],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        "white-transparent": "rgba(255, 255, 255, 0.7)",
        "black-transparent": "rgba(0, 0, 0, 0.7)",
        "green-transparent": "rgba(102, 187, 106, 0.5)",
      },
      fontFamily: {
        urbanist: ["Urbanist", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        sundylle: ["Sundylle", "sans-serif"],
      },
      transitionTimingFunction: {
        bounce: "cubic-bezier(0.25, 1, 0.5, 1)",
        smooth: "cubic-bezier(0.25, 1, 0.5, 1)",
        "in-out-back": "cubic-bezier(0.68, -0.55, 0.27, 1.55)",
        "in-out-smooth": "cubic-bezier(0.4, 0.0, 0.2, 1)",
      },
      keyframes: {
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        gradient: "gradient 8s linear infinite",
      },
      aspectRatio: {
        "4/3": "4 / 3",
      },
    },
  },
  plugins: [flowbite.plugin()],
};
