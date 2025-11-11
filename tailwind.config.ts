import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0d0d0f",
          700: "#1f1f24",
          500: "#2c2c33",
          300: "#3e3e47"
        },
        sand: {
          50: "#f9f6f1",
          100: "#ede8e0"
        },
        mint: {
          300: "#98c1a5",
          400: "#7cae92"
        },
        coral: {
          400: "#f28c8c"
        }
      }
    }
  },
  plugins: []
};

export default config;
