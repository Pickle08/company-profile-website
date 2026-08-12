/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#111111",
                accent: "#0C4137",
                "body-gray": "#565656",
                "border-light": "rgba(17, 17, 17, 0.13)",
            },
            fontFamily: {
                heading: ['"Schibsted Grotesk"', "Inter", "sans-serif"],
                body: ["Inter", "sans-serif"],
            },
            animation: {
                marquee: "marquee 25s linear infinite",
                "fade-up": "fadeUp 0.8s ease-out both",
            },
            keyframes: {
                marquee: {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-50%)" },
                },
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
            },
        },
    },
};
