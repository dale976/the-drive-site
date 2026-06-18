/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brandDark: '#0B0F12',
                brandTeal: '#00A896',
                brandGray: '#1A2126',
            },
        },
    },
    plugins: [],
}
