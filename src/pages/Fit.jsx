import { lazy, Suspense } from 'react';
import PageHeader from '../components/ui/PageHeader';
import useHydrated from '../lib/useHydrated';

const FitCheck = lazy(() => import('../components/fit/FitCheck'));

const Fit = () => {
    const hydrated = useHydrated();
    return (
        <div className="pt-2 md:pt-4">
            <PageHeader
                eyebrow="Fit check"
                title="Do I fit your role?"
                lede="Paste a job description. You get the evidence for me and the evidence against me, line by line, each with a link."
                className="!mb-8"
            />
            {hydrated ? (
                <Suspense fallback={<div className="min-h-[26rem] rounded-lg border border-border bg-card" aria-busy="true" aria-label="Loading the fit check" />}>
                    <FitCheck />
                </Suspense>
            ) : (
                <div className="min-h-[26rem] rounded-lg border border-border bg-card p-6">
                    <noscript>
                        <p>
                            This check runs in your browser, so it needs JavaScript. Without it, <a href="/skills" className="text-link underline">the skills page</a> lists the evidence behind each skill.
                        </p>
                    </noscript>
                </div>
            )}
            <section className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
                {[
                    ['It is a lookup, not an AI', 'Your text is matched against a dictionary and a list of claims, each linked to where it is backed up. The same text always gives the same answer.'],
                    ['It stays in your browser', 'Nothing you paste is sent, stored or put in the address bar. You can check that in the network tab.'],
                    ['It leans against me', 'There is no score, because a candidate scoring himself means little. Years of experience never count in full, and project work is not called job experience.'],
                ].map(([title, body]) => (
                    <div key={title}>
                        <h2 className="mb-2 font-display text-lg font-semibold tracking-tight">{title}</h2>
                        <p className="text-sm leading-relaxed text-muted">{body}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Fit;
