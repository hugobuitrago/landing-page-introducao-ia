import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#050816",
        nebula: "#0b1026",
        cyanGlow: "#22d3ee",
        violetGlow: "#8b5cf6",
      },
      boxShadow: {
        glow: "0 0 60px rgba(34, 211, 238, 0.18)",
        violet: "0 0 80px rgba(139, 92, 246, 0.2)",
      },
      backgroundImage: {
        "radial-cyan": "radial-gradient(circle at center, rgba(34,211,238,0.22), transparent 35%)",
      },
    },
  },
  plugins: [],
};

export default config;
