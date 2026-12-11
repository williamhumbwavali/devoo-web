import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#18211F", canvas: "#F4F6F3", sun: "#BDE8A5", rose: "#E0F0E7", lilac: "#EAF1EC", late: "#C65353", ok: "#28765D" },
    fontFamily: { sans: ['"Space Grotesk"', "Inter", '"Helvetica Neue"', "Arial", "sans-serif"] },
    keyframes: { pop: { from: { opacity: "0", transform: "translateY(8px) scale(.98)" }, to: { opacity: "1", transform: "none" } } },
    animation: { pop: "pop .18s ease-out" },
  } },
  plugins: [],
};
export default config;
