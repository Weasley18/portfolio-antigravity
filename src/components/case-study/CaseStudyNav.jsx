import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { caseStudies } from '../../data/caseStudies';
import { keyStyle, projectKey } from '../../data/keys';

const Arrow = ({ study, dir }) => (
    <Link to={`/work/${study.slug}`} style={keyStyle(projectKey(study.slug))} className={`cap cap-lg cap-key flex h-[calc(100%-9px)] items-center gap-5 p-6 md:p-8 ${dir === 'next' ? 'flex-row-reverse text-right' : ''}`}>
        {dir === 'next' ? <ArrowRight size={34} strokeWidth={2.6} aria-hidden="true" className="glow shrink-0" /> : <ArrowLeft size={34} strokeWidth={2.6} aria-hidden="true" className="glow shrink-0" />}
        <span className="min-w-0">
            <span className="block font-bold">{dir === 'next' ? 'Next' : 'Previous'}</span>
            <span className="glow block font-display text-5xl font-black leading-[0.88] md:text-6xl">{caseStudies[study.slug]?.short ?? study.title}</span>
        </span>
    </Link>
);

/** The arrow keys. They work on the visitor's keyboard too. */
const CaseStudyNav = ({ prev, next }) => (
    <nav aria-label="More case studies" className="mt-16 grid gap-5 sm:grid-cols-2 md:mt-20">
        {prev ? <Arrow study={prev} dir="prev" /> : <span className="hidden sm:block" />}
        {next && <Arrow study={next} dir="next" />}
    </nav>
);

export default CaseStudyNav;
