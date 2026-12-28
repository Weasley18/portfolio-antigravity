import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/caseStudies';
import { looks, lookStyle } from '../../data/looks';
import Glasses from '../ui/Glasses';

const Pair = ({ study, label }) => (
    <Link to={`/work/${study.slug}`} style={lookStyle(study.slug)} className="tinted press press-lg flex h-full items-center gap-6 !border-look p-6 pb-8 md:p-8 md:pb-10">
        <Glasses lens={looks[study.slug]?.lens} style={{ '--frame': 'var(--look)' }} className="h-auto w-28 shrink-0 sm:w-24 md:w-40" />
        <span className="min-w-0">
            <span className="block font-bold">{label}</span>
            <span className="block font-display text-3xl font-extrabold leading-none tracking-[-0.025em] text-look md:text-4xl">{caseStudies[study.slug]?.short ?? study.title}</span>
        </span>
    </Link>
);

const CaseStudyNav = ({ prev, next }) => (
    <nav aria-label="More case studies" className="mt-16 grid gap-5 sm:grid-cols-2 md:mt-20">
        {prev ? <Pair study={prev} label="Previous" /> : <span className="hidden sm:block" />}
        {next && <Pair study={next} label="Next" />}
    </nav>
);

export default CaseStudyNav;
