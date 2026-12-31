import { useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/caseStudies';
import { shapes } from '../../lib/swarm/shapes';
import Swarm from '../ui/Swarm';

const Side = ({ study, label }) => {
    const [near, setNear] = useState(false);
    return (
        <Link
            to={`/work/${study.slug}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(true)}
            onPointerLeave={() => setNear(false)}
            className="press press-lg flex h-full items-center gap-6 pt-6 md:gap-8"
        >
            <Swarm shape={shapes[study.slug] ?? shapes.graph} auto={false} want={near} grain={26} className="swarm-waits h-24 w-28 shrink-0 md:h-32 md:w-44" />
            <span className="min-w-0">
                <span className="block font-semibold">{label}</span>
                <span className="title-name mt-1.5 block text-xl md:text-2xl">{caseStudies[study.slug]?.short ?? study.title}</span>
            </span>
        </Link>
    );
};

const CaseStudyNav = ({ prev, next }) => (
    <nav aria-label="More case studies" className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-24">
        {prev ? <Side study={prev} label="Previous" /> : <span className="hidden sm:block" />}
        {next && <Side study={next} label="Next" />}
    </nav>
);

export default CaseStudyNav;
