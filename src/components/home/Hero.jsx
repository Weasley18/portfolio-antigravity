import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { caseStudies } from '../../data/caseStudies';
import { shapes } from '../../lib/swarm/shapes';
import Swarm from '../ui/Swarm';

const flagships = projects.filter((p) => p.isFlagship);
const nameOf = (p) => caseStudies[p.slug]?.short ?? p.title;

// What the dots are, for people who can't see them
const PICTURE = {
    hirelens: 'a page under a magnifying glass',
    vaani: 'a sound wave',
    'the-docket': 'a set of scales',
    secpipe: 'a closed padlock',
    unmaad: 'a firework',
    finsaathi: 'a rupee sign',
};
const LINE = {
    hirelens: 'HireLens checks a resume against a job, and quotes the line behind every claim it makes.',
    vaani: 'Vaani writes down Hindi and English the way you mix them, while you’re still talking.',
    'the-docket': 'In The Docket two AI lawyers argue the case, and human jurors decide it.',
    secpipe: 'SecPipe puts one security gate on every pull request. If a scan goes quiet, the gate stays shut.',
    unmaad: 'Unmaad takes a festival’s sample season of sponsor data and turns it into a plan.',
    finsaathi: 'FinSaathi gives money advice, and leaves the arithmetic to arithmetic.',
};

// The longest line keeps its room from the start, so nothing moves when the words change
const LONGEST = Object.values(LINE).reduce((a, b) => (b.length > a.length ? b : a));
const WORDS = 'max-w-[31em] font-display text-[clamp(1.25rem,0.9rem+1.25vw,1.85rem)] font-[550] leading-[1.28] tracking-[-0.016em] [grid-area:1/1]';

/**
 * The first screen. The dots spell his name. Point at a project, or move to it
 * by keyboard, and they turn into it. On a touch screen the first tap shows it
 * and the second opens it.
 */
const Hero = () => {
    const [slug, setSlug] = useState(null);

    // Tapping anywhere else goes back to the name
    useEffect(() => {
        if (!slug) return undefined;
        const away = (e) => e.pointerType !== 'mouse' && !e.target.closest('[data-projects]') && setSlug(null);
        document.addEventListener('pointerdown', away);
        return () => document.removeEventListener('pointerdown', away);
    }, [slug]);

    return (
        <section aria-label="Start here" className="flex min-h-[max(34rem,calc(100svh-5.5rem))] flex-col pb-4">
            <Swarm shape={shapes[slug ?? 'harsh']} label={slug ? `Thousands of dots in the shape of ${PICTURE[slug]}` : 'Thousands of dots spelling Harsh'} className="min-h-[13rem] flex-1 cursor-crosshair" />

            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-14 gap-y-4">
                <div className="grid min-w-0 flex-[1_1_32rem] items-end">
                    <span aria-hidden="true" data-line={LONGEST} className={`invisible before:content-[attr(data-line)] ${WORDS}`} />
                    <h1 className={`transition-opacity duration-150 ${WORDS} ${slug ? 'opacity-0' : ''}`}>
                        I’m a final-year student in Bengaluru. I build AI backends that show their evidence.
                    </h1>
                    <p id="hero-line" aria-live="polite" className={WORDS}>
                        {slug && LINE[slug]}
                    </p>
                </div>
                <p className="max-w-[17rem] text-base leading-normal text-muted">
                    {slug ? (
                        <span className="hidden [@media(hover:none)]:inline">Tap it again to open it.</span>
                    ) : (
                        <>Push through the dots, or press and hold to pull them all in.</>
                    )}
                </p>
            </div>

            <ul data-projects aria-label="Projects" onPointerLeave={(e) => e.pointerType === 'mouse' && setSlug(null)} className="mt-6 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-[1.1rem]">
                {flagships.map((p) => (
                    <li key={p.slug}>
                        <Link
                            to={`/work/${p.slug}`}
                            aria-describedby="hero-line"
                            onPointerEnter={(e) => e.pointerType === 'mouse' && setSlug(p.slug)}
                            onFocus={(e) => e.target.matches(':focus-visible') && setSlug(p.slug)}
                            onBlur={() => window.matchMedia('(hover: hover)').matches && setSlug(null)}
                            onClick={(e) => {
                                if (window.matchMedia('(hover: none)').matches && slug !== p.slug) {
                                    e.preventDefault();
                                    setSlug(p.slug);
                                }
                            }}
                            className={`press press-lg title-item block !border-t-[3px] py-3.5 !text-[1.02rem] !font-bold sm:!text-[1.12rem] ${slug === p.slug ? '!border-accent !text-accent' : ''}`}
                        >
                            {nameOf(p)}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Hero;
