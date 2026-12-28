import { useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { themeStore } from '../../lib/stores';

const ThemeToggle = () => {
    const theme = useSyncExternalStore(themeStore.subscribe, themeStore.get, themeStore.getServer);
    const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';

    return (
        <button
            type="button"
            onClick={() => themeStore.set(theme === 'light' ? 'dark' : 'light')}
            className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink"
            aria-label={label}
            title={label}
        >
            {/* Both icons render and CSS picks one, so there is no flash before hydration */}
            <Moon size={18} className="dark:hidden" aria-hidden="true" />
            <Sun size={18} className="hidden dark:block" aria-hidden="true" />
        </button>
    );
};

export default ThemeToggle;
