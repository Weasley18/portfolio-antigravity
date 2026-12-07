/** @type {import('tailwindcss').Config} */
// Tokens live in src/index.css as CSS variables (light + dark), and the
// contract for which may touch which is in .tastemaker/style-lock.md.
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                display: ['Archivo', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                bg: {
                    DEFAULT: 'var(--bg)',
                    primary: 'var(--bg)',
                    secondary: 'var(--surface)',
                    elevated: 'var(--card)',
                },
                surface: 'var(--surface)',
                card: 'var(--card)',
                ink: {
                    DEFAULT: 'var(--text)',
                    muted: 'var(--muted)',
                },
                text: {
                    primary: 'var(--text)',
                    secondary: 'var(--muted)',
                },
                muted: 'var(--muted)',
                primary: 'var(--primary)',
                'on-primary': 'var(--on-primary)',
                link: 'var(--link)',
                accent: {
                    DEFAULT: 'var(--accent)',
                    // legacy names used inside the simulations
                    warm: 'var(--link)',
                    warmSoft: 'var(--tint)',
                    cool: 'var(--accent)',
                    coolSoft: 'var(--accent-tint)',
                },
                tint: 'var(--tint)',
                ok: 'var(--ok)',
                warn: 'var(--warn)',
                sage: 'var(--ok)',
                gold: 'var(--warn)',
                garnet: 'var(--primary)',
                blau: 'var(--primary)',
                border: 'var(--border)',
            },
            boxShadow: {
                paper: '0 1px 2px var(--shadow-color)',
            },
            maxWidth: {
                prose: '68ch',
            },
        },
    },
    plugins: [require('@tailwindcss/container-queries')],
}
