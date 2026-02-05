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
                foreground: "#000000", // Basic Black for high contrast
                primary: {
                    DEFAULT: "#004aad", // Updated Brand Blue
                    light: "#337ab7",
                    dark: "#00337a",
                },
                accent: {
                    DEFAULT: "#FFCC00", // Complementary Bright Yellow/Orange for accents if needed
                },
                grey: {
                    50: "#F9FAFB",
                    100: "#F3F4F6",
                    200: "#E5E7EB",
                    800: "#1F2937",
                }
            },
            fontFamily: {
                sans: [
                    "Meiryo",
                    "Hiragino Kaku Gothic ProN",
                    "Hiragino Sans",
                    "Verdana",
                    "sans-serif"
                ],
            },
        },
    },
    plugins: [],
};
export default config;
