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
        // Square, like the dots. Only true circles are round.
        borderRadius: { none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '9999px' },
        extend: {
            fontFamily: {
                sans: ['"Onest Variable"', 'Onest', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                display: ['"Mona Sans Variable"', '"Mona Sans"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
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
                'accent-tint': 'var(--accent-tint)',
                'ok-tint': 'var(--ok-tint)',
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
                    ink: '#e6e8ff',
                    muted: '#aeaef0',
                },
            },
            maxWidth: {
                prose: '68ch',
            },
        },
    },
    plugins: [require('@tailwindcss/container-queries')],
}
