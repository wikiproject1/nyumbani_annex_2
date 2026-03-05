/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#1F3D2B", // Forest Green
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#E8DCCF", // Sand Beige
                    foreground: "#1A1A1A",
                },
                accent: {
                    DEFAULT: "#D98E04", // Sunset Orange
                    foreground: "#FFFFFF",
                },
                background: "#FFFFFF",
                foreground: "#1A1A1A",
                card: {
                    DEFAULT: "#FFFFFF",
                    foreground: "#1A1A1A",
                },
                popover: {
                    DEFAULT: "#FFFFFF",
                    foreground: "#1A1A1A",
                },
                muted: {
                    DEFAULT: "#F4F4F4",
                    foreground: "#71717A",
                },
                border: "#E4E4E7",
                input: "#E4E4E7",
                ring: "#1F3D2B",
            },
            fontFamily: {
                serif: ["Playfair Display", "serif"],
                sans: ["Inter", "sans-serif"],
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
        },
    },
    plugins: [],
}
