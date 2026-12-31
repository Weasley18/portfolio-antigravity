import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { themeStore } from './stores';

/** Carries out the plain-data actions that lib/commands.js returns. */
export default function useRunAction() {
    const navigate = useNavigate();
    return useCallback(
        async (action) => {
            if (!action) return null;
            if (action.go) navigate(action.go);
            if (action.theme) themeStore.set(action.theme === 'toggle' ? (themeStore.get() === 'dark' ? 'light' : 'dark') : action.theme);
            if (action.open) window.open(action.open, '_blank', 'noopener');
            if (action.copy) {
                try {
                    await navigator.clipboard.writeText(action.copy);
                    return 'copied to your clipboard';
                } catch {
                    return null; // clipboard blocked: the address is on screen anyway
                }
            }
            return null;
        },
        [navigate],
    );
}
