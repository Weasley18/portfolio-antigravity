/** @type {import('tailwindcss').Config} */
// Tokens live in src/index.css as CSS variables (light + dark), and the
// contract for which may touch which is in .tastemaker/style-lock.md.

// Lets opacity modifiers such as bg-bg/85 work with the CSS-variable tokens
const token = (name) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        // Regular expressions in these files look like Tailwind classes
        "!./src/lib/fit/**",
        "!./src/simulations/finsaathi/parseSms.js",
    ],
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Gabarito Variable"', 'Gabarito', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                display: ['"Gabarito Variable"', 'Gabarito', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                bg: {
                    DEFAULT: token('--bg'),
                    primary: token('--bg'),
                    secondary: token('--surface'),
                    elevated: token('--card'),
                },
                surface: token('--surface'),
                card: token('--card'),
                ink: {
                    DEFAULT: token('--text'),
                    muted: token('--muted'),
                },
                text: {
                    primary: token('--text'),
                    secondary: token('--muted'),
                },
                muted: token('--muted'),
                primary: token('--primary'),
                'on-primary': 'var(--on-primary)',
                link: token('--link'),
                accent: {
                    DEFAULT: token('--accent'),
                    // legacy names used inside the simulations
                    warm: token('--link'),
                    warmSoft: 'var(--tint)',
                    cool: token('--accent'),
                    coolSoft: 'var(--accent-tint)',
                },
                tint: 'var(--tint)',
                look: 'var(--look)',
                ok: token('--ok'),
                warn: token('--warn'),
                sage: token('--ok'),
                gold: token('--warn'),
                garnet: token('--fill'),
                blau: token('--fill'),
                border: token('--border'),
                // Terminals and simulation title bars: dark in both themes
                case: {
                    DEFAULT: token('--case'),
                    line: token('--case-line'),
                    ink: '#eef5ff',
                    muted: '#b0bfdf',
                },
            },
            maxWidth: {
                prose: '68ch',
            },
        },
    },
    plugins: [require('@tailwindcss/container-queries')],
}
