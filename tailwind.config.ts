import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F7F8F9",
          50: "#FBFCFD",
          100: "#F7F8F9",
          200: "#E9ECEF",
          300: "#D0D5DB",
        },
        pool: {
          DEFAULT: "#3E88B5",
          800: "#2A6587",
          700: "#347597",
          500: "#3E88B5",
          300: "#7AB1D1",
        },
        sand: {
          DEFAULT: "#C9B796",
          700: "#9A8A6E",
          500: "#C9B796",
        },
        slate: {
          DEFAULT: "#2B3A47",
          900: "#1A242F",
          700: "#2B3A47",
          500: "#586675",
          300: "#8A95A3",
        },
      },
      fontFamily: {
        display: ['"Manrope"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
