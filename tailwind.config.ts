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
                primary: "#F8FAFC", // Soft Cloud White
                secondary: "#0F172A", // Deep Ink Blue
                accent: "#3B82F6", // Modern Sky Blue
                gold: "#F59E0B", // Premium Highlight
                background: "white",
                foreground: "#0F172A",
                border: "hsl(214.3 31.8% 91.4%)", // Standard light border
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                display: ["Space Grotesk", "sans-serif"],
            },
            backgroundImage: {
                "gradient-light": "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)",
            },
        },
    },
    plugins: [],
};
export default config;
