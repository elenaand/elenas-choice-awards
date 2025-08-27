import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        foreground: "var(--foreground)",
        background: "var(--background)",

        red: "#A34343",
        sand: "#E9C874",
        blue: "#C0D6E8",
        darkblue: "#2D446E",
      },
    },
  },
  plugins: [],
} satisfies Config;
