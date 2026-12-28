import { lazy, Suspense, useEffect, useState } from 'react';
import { Search } from 'lucide-react';

const CommandPalette = lazy(() => import('./CommandPalette'));

/** The nav button and the Cmd/Ctrl+K shortcut. The palette loads on first use. */
const PaletteButton = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
            e.preventDefault();
            setOpen((o) => !o);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, []);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Search this site"
                aria-keyshortcuts="Meta+K Control+K"
                title="Search (Ctrl or Cmd + K)"
                className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink"
            >
                <Search size={18} aria-hidden="true" />
            </button>
            {open && (
                <Suspense fallback={null}>
                    <CommandPalette onClose={() => setOpen(false)} />
                </Suspense>
            )}
        </>
    );
};

export default PaletteButton;
