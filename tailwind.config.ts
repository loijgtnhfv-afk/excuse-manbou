import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        marugo: [
          '"Hiragino Maru Gothic ProN"',
          '"ヒラギノ丸ゴ ProN"',
          '"Quicksand"',
          '"Zen Maru Gothic"',
          '"Rounded Mplus 1c"',
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        cream: "#FFF7EC",
        coral: "#FF9A8B",
        sakura: "#FFD3E0",
        softink: "#5B4A56",
        muted: "#9A8A95",
      },
      borderRadius: {
        cushion: "20px",
      },
      boxShadow: {
        soft: "0 8px 24px -8px rgba(255, 154, 139, 0.35)",
        softer: "0 4px 16px -6px rgba(180, 120, 130, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
