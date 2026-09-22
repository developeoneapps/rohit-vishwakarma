import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#FFFFFF",
          tint: "#E6F2FF",
          dark: "#12151D",
        },
        primary: {
          DEFAULT: "#0A70EB",
          hover: "#085ec7",
          text: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#101314",
        },
        muted: {
          DEFAULT: "#6B7280",
        },
        border: {
          divider: "#E5E7EB",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
      borderRadius: {
        button: "8px",
        tile: "14px",
        card: "14px",
      },
      maxWidth: {
        container: "1240px",
      },
    },
  },
  plugins: [],
};
export default config;
