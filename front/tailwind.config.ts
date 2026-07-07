import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "sans-serif"],
      },
    },
  },
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
};

export default config;