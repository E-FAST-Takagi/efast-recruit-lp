import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#FFFFFF",
                foreground: "#0B0F19", // Deep Navy/Black
                primary: {
                    DEFAULT: "#003366", // Intelligent Blue
                    light: "#004aad",
                    dark: "#001a33",
                },
                accent: {
                    DEFAULT: "#5de0e6", // Electric Blue
                },
                grey: {
                    100: "#F3F4F6",
                    200: "#E5E7EB",
                    800: "#1F2937",
                }
            },
            fontFamily: {
                sans: ["var(--font-noto-sans-jp)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
