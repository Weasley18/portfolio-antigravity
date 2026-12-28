import { useEffect, useSyncExternalStore } from 'react';
import { projects } from '../../data/projects';
import { caseStudies } from '../../data/caseStudies';
import { looks } from '../../data/looks';
import { lookStore } from '../../lib/stores';
import Glasses from '../ui/Glasses';
import MorphLink from '../ui/MorphLink';
import PillLink from '../ui/PillLink';

const flagships = projects.filter((p) => p.isFlagship);
const nameOf = (p) => caseStudies[p.slug]?.short ?? p.title;

/**
 * The home page. Large glasses whose eyes follow the visitor. Point at a
 * project, or move to it by keyboard, and the lenses show what it is about
 * while the whole page takes its colour. On a touch screen the first tap looks
 * and the second opens.
 */
const Look = () => {
    const slug = useSyncExternalStore(lookStore.subscribe, lookStore.get, lookStore.getServer);
    const setSlug = lookStore.set;
    useEffect(() => () => lookStore.set(null), []); // leaving the page
    const look = looks[slug];
    const project = flagships.find((p) => p.slug === slug);

    return (
        <section aria-label="Start here" className="pb-4">
            <div className="bleed px-4 sm:px-6">
                <Glasses arms lens={look?.lens} label={look ? `Glasses showing ${look.lens.join(' and ')}` : 'A pair of glasses, looking at you'} className="mx-auto h-auto w-full max-w-[min(68rem,calc(44vh*2.77))]" />
            </div>

            <div className="mt-8 grid gap-x-16 gap-y-8 md:mt-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
                <div>
                    <h1 className="max-w-[12em] font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">I build backends and AI tools, and I look hard at how they break.</h1>
                </div>
                <ul onPointerLeave={(e) => e.pointerType === 'mouse' && setSlug(null)} className="grid grid-cols-2 gap-x-6 gap-y-1 md:gap-x-10" aria-label="Projects">
                    {flagships.map((p) => (
                        <li key={p.slug}>
                            <MorphLink
                                to={`/work/${p.slug}`}
                                aria-describedby="look-line"
                                onPointerEnter={(e) => e.pointerType === 'mouse' && setSlug(p.slug)}
                                onFocus={(e) => e.target.matches(':focus-visible') && setSlug(p.slug)}
                                onClick={(e) => {
                                    if (window.matchMedia('(hover: none)').matches && slug !== p.slug) {
                                        e.preventDefault();
                                        setSlug(p.slug);
                                    }
                                }}
                                className={`block w-fit py-1.5 font-display text-[1.9rem] font-extrabold leading-tight tracking-[-0.025em] transition-opacity sm:text-4xl md:text-[2.9rem] md:leading-[1.1] ${slug && slug !== p.slug ? 'opacity-[0.62]' : ''} ${slug === p.slug ? 'text-look' : ''}`}
                            >
                                <span data-morph-title>{nameOf(p)}</span>
                            </MorphLink>
                        </li>
                    ))}
                </ul>
                <p id="look-line" aria-live="polite" className="min-h-[5.6em] max-w-[34em] text-lg leading-snug sm:min-h-[4.2em] md:text-xl md:leading-snug">
                    {look ? (
                        <>
                            {look.line} <span className="hidden font-bold [@media(hover:none)]:inline">Tap again to open it.</span>
                        </>
                    ) : (
                        <>
                            I’m Harsh, a final-year student in Bengaluru. <span className="[@media(hover:none)]:hidden">Point at a project and I’ll look at it with you.</span>
                            <span className="hidden [@media(hover:none)]:inline">Tap a project and I’ll look at it with you.</span>
                        </>
                    )}
                </p>
                <div className="flex flex-wrap items-start gap-3">
                    <PillLink to="/fit">Check my fit for your role</PillLink>
                    <PillLink to={project ? `/work/${slug}` : '/work'} variant="outline" icon={false}>
                        {project ? `Open ${nameOf(project)}` : 'See all the work'}
                    </PillLink>
                </div>
            </div>
        </section>
    );
};

export default Look;
