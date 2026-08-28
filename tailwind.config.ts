import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        phone: "420px",
      },
      colors: {
        stone: {
          DEFAULT: "#F3F7F2",
          soft: "#E5EFE6",
          muted: "#C8D9CB",
        },
        ink: {
          DEFAULT: "#1A2E22",
          soft: "#3D5A45",
          faint: "#6B8570",
        },
        spruce: {
          DEFAULT: "#2D6A4F",
          dark: "#1B4332",
          light: "#D8F3DC",
          mist: "#95D5B2",
        },
        lake: {
          DEFAULT: "#4EA8DE",
          soft: "#CAE9F5",
          deep: "#1D6FA5",
        },
        trail: {
          DEFAULT: "#D4A373",
          soft: "#F5E6D3",
          deep: "#B07D4F",
        },
        meadow: {
          DEFAULT: "#52B788",
          soft: "#B7E4C7",
        },
        gold: {
          DEFAULT: "#E9B44C",
          soft: "#FBF0D0",
        },
        surface: "#FFFEF9",
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        body: ["var(--font-figtree)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(27, 67, 50, 0.06), 0 1px 2px rgba(27, 67, 50, 0.04)",
        lift: "0 8px 24px rgba(27, 67, 50, 0.12)",
      },
      backgroundImage: {
        atmosphere:
          "radial-gradient(ellipse 100% 70% at 0% 0%, rgba(78, 168, 222, 0.22), transparent 50%), radial-gradient(ellipse 80% 50% at 100% 5%, rgba(233, 180, 76, 0.18), transparent 45%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(82, 183, 136, 0.15), transparent 50%), linear-gradient(180deg, #F7FBF6 0%, #E8F2EA 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
