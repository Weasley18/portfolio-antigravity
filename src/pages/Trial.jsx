import { lazy, Suspense } from 'react';
import PageHeader from '../components/ui/PageHeader';
import useHydrated from '../lib/useHydrated';
import { charge, counsel, speeches } from '../data/trial';

const Courtroom = lazy(() => import('../components/trial/Courtroom'));

// Shown to anyone without JavaScript: the whole argument, as text
const Script = () => (
    <div className="rounded-lg border border-border bg-card p-6">
        <p className="mb-4 font-display text-xl font-semibold tracking-tight">The charge: {charge}</p>
        <noscript>
            <ol className="space-y-4">
                {speeches.map((s) => (
                    <li key={s.text}>
                        <strong>{counsel[s.by].side}:</strong> {s.text}
                    </li>
                ))}
            </ol>
        </noscript>
    </div>
);

const Trial = () => {
    const hydrated = useHydrated();
    return (
        <div className="pt-2 md:pt-4">
            <PageHeader
                eyebrow="Harsh on trial"
                title="Should you hire me? Hear both sides."
                lede="One counsel argues against hiring me. The other defends me with exhibits. You ask the questions, then you vote."
                className="!mb-8"
            />
            <div className="min-h-[34rem]">
                {hydrated ? (
                    <Suspense fallback={<div className="h-[34rem] rounded-lg border border-border bg-card" aria-busy="true" aria-label="Opening the courtroom" />}>
                        <Courtroom />
                    </Suspense>
                ) : (
                    <Script />
                )}
            </div>
        </div>
    );
};

export default Trial;
