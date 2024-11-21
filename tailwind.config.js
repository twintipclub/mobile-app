const colors = require("./constants/constants").colors;

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ...colors,
      },
      fontFamily: {
        sans: ["roboto-400", "sans-serif"],
        "roboto-100": ["roboto-100", "sans-serif"],
        "roboto-100i": ["roboto-100i", "sans-serif"],
        "roboto-300": ["roboto-300", "sans-serif"],
        "roboto-300i": ["roboto-300i", "sans-serif"],
        "roboto-400": ["roboto-400", "sans-serif"],
        "roboto-400i": ["roboto-400i", "sans-serif"],
        "roboto-500": ["roboto-500", "sans-serif"],
        "roboto-500i": ["roboto-500i", "sans-serif"],
        "roboto-700": ["roboto-700", "sans-serif"],
        "roboto-700i": ["roboto-700i", "sans-serif"],
        "roboto-900": ["roboto-900", "sans-serif"],
        "roboto-900i": ["roboto-900i", "sans-serif"],
      },
    },
  },
  plugins: [],
};
