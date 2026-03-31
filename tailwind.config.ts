import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: "class",
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
        sans: ['var(--font-inter)'],
        heading: ['var(--font-playfair)'],
        },
            colors: {
                // Aquí definimos nuestro color de marca
                accent: {
                    DEFAULT: '#0EA5E9', // Un cian brillante (sky-500)
                    hover: '#0284C7',   // Un azul más oscuro para hover (sky-600)
                },
                background: 'var(--background)',
                foreground: 'var(--foreground)',
            },
        },
    },
    plugins: [],
};
export default config;

