import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const readTheme = () =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

const ThemeToggle = () => {
    // index.html sets the attribute before paint, so start from that
    const [theme, setTheme] = useState(readTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === 'light' ? 'dark' : 'light';
        setTheme(next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // storage blocked: the toggle still works for this visit
        }
    };

    const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink"
            aria-label={label}
            title={label}
        >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
    );
};

export default ThemeToggle;
