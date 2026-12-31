import { lazy, Suspense, useState } from 'react';
import { Play } from 'lucide-react';

const Shootout = lazy(() => import('./Shootout'));

/** Nothing from the game downloads until the visitor asks for it. */
const PenaltyCard = ({ title, note }) => {
    const [on, setOn] = useState(false);
    if (on) {
        return (
            <Suspense fallback={<div className="aspect-[800/560] bg-case" aria-busy="true" aria-label="Loading the game" />}>
                <Shootout />
            </Suspense>
        );
    }
    return (
        <button
            type="button"
            onClick={() => setOn(true)}
            className="press press-lg flex w-full items-center gap-5 !border-t-[3px] py-5 text-left"
        >
            <span className="grid h-14 w-14 shrink-0 place-items-center bg-[#ff2d8a] text-[#0a0733]">
                <Play size={21} fill="currentColor" aria-hidden="true" />
            </span>
            <span>
                <span className="title-item block !text-[1.4rem]">{title}</span>
                <span className="block text-muted">{note}</span>
            </span>
        </button>
    );
};

export default PenaltyCard;
