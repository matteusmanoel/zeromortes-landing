import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{ts,tsx}",
        "./src/app/**/*.{ts,tsx}",
        "./src/components/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ffbf28",
                dark: "#4a4c4d",
                danger: "#ef3f3c",
                light: "#ffffff",
                black: "#000000",
            },
            fontFamily: {
                // Registra "Telegraf" como fonte primária da família sans
                sans: ["Telegraf", "ui-sans-serif", "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
};

export default config;
