import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { caseStudies } from '../../data/caseStudies';
import { shapes } from '../../lib/swarm/shapes';
import Swarm from '../ui/Swarm';

const flagships = projects.filter((p) => p.isFlagship);

/**
 * The projects one at a time. The picture stays put while the text scrolls, and
 * the dots turn into whichever project is being read.
 */
const Story = () => {
    const [active, setActive] = useState(0);
    const list = useRef(null);

    useEffect(() => {
        const wide = window.matchMedia('(min-width: 1024px)').matches;
        const watch = new IntersectionObserver((seen) => seen.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))), { rootMargin: wide ? '-48% 0px -48% 0px' : '-68% 0px -28% 0px' });
        list.current.querySelectorAll('li').forEach((li) => watch.observe(li));
        // Above the list the first project is next, however far the visitor jumped.
        // The margin counts everything already scrolled past as seen.
        const above = new IntersectionObserver(([e]) => !e.isIntersecting && setActive(0), { rootMargin: '1000000px 0px 0px 0px' });
        above.observe(list.current);
        return () => [watch, above].forEach((w) => w.disconnect());
    }, []);

    return (
        <div className="lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div className="sticky top-16 z-10 h-[38svh] bg-bg py-5 lg:h-[calc(100svh-4rem)] lg:py-[16svh]">
                <Swarm shape={shapes[flagships[active].slug]} className="h-full" />
            </div>
            <ol ref={list}>
                {flagships.map((p, i) => {
                    const study = caseStudies[p.slug];
                    return (
                        <li key={p.slug} data-i={i} className="flex min-h-[52svh] flex-col items-start justify-center py-10 lg:min-h-[74svh]">
                            <h3 className="title-name text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)]">{study.short ?? study.title}</h3>
                            <p className="mt-4 max-w-[28em] text-xl leading-snug">{study.tagline}</p>
                            <p className="mt-5 max-w-[30em] leading-relaxed text-muted">
                                <strong className="font-bold text-ink tnum">{study.results[0].value}</strong> {study.results[0].label}
                            </p>
                            <Link to={`/work/${p.slug}`} className="press mt-7 inline-flex h-12 items-center gap-2 px-5 text-[17px] font-semibold">
                                Open {study.short ?? study.title} <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

export default Story;
