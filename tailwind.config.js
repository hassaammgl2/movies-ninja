// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   // NOTE: Update this to include the paths to all files that contain Nativewind classes.
//   // content: ["./app", "./components/**/*.{js,jsx,ts,tsx}"],
//   content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/ *.{ js, jsx, ts, tsx }"],
//   presets: [require("nativewind/preset")],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#030014",
//         secondary: "#151312",
//         light: {
//           100: "#D6C6FF",
//           200: "#A8B5DB",
//           300: "#9CA4AB",
//         },
//         accent: "#AB8BFF"
//       }
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#030014",
        secondary: "#151312",
        ratingBox: "#221F3D",
        searchBar: "#0F0D23",
        text: "#9CA4AB",
        darkAccent: "#AB8BFF",
        accentText: "#A8B5DB",
        secondaryText: "#D6C7FF",
      },
    },
  },
  plugins: [],
};