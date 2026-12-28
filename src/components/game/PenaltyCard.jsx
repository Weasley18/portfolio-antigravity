import { lazy, Suspense, useState } from 'react';
import { Play } from 'lucide-react';

const Shootout = lazy(() => import('./Shootout'));

/** Nothing from the game downloads until the visitor asks for it. */
const PenaltyCard = () => {
    const [on, setOn] = useState(false);
    if (on) {
        return (
            <Suspense fallback={<div className="aspect-[800/560] rounded-lg bg-[#0a0e11]" aria-busy="true" aria-label="Loading the game" />}>
                <Shootout />
            </Suspense>
        );
    }
    return (
        <button
            type="button"
            onClick={() => setOn(true)}
            className="group flex w-full items-center gap-4 rounded-lg border border-border bg-card p-5 text-left transition-colors hover:border-link/60"
        >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                <Play size={18} fill="currentColor" aria-hidden="true" className="translate-x-px" />
            </span>
            <span>
                <span className="block font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-link">Or take a penalty</span>
                <span className="block text-sm text-muted">Five kicks on a Kolkata street, from the maker of Para Football.</span>
            </span>
        </button>
    );
};

export default PenaltyCard;
