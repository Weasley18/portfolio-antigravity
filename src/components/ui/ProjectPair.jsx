import { useState } from 'react';
import { caseStudies } from '../../data/caseStudies';
import { looks, lookStyle } from '../../data/looks';
import Glasses from './Glasses';
import MorphLink from './MorphLink';

/**
 * A main project as a pair on the optician's shelf, in its own colour. The
 * lenses show what it's about. Point at them and they look back.
 */
const ProjectPair = ({ project, className = '' }) => {
    const [near, setNear] = useState(false);
    const study = caseStudies[project.slug];
    const metric = study?.results?.[0];
    return (
        <MorphLink
            to={`/work/${project.slug}`}
            style={lookStyle(project.slug)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(true)}
            onPointerLeave={() => setNear(false)}
            className={`tinted press press-lg group flex h-full flex-col !border-look p-6 pb-8 md:p-7 md:pb-9 ${className}`}
        >
            <Glasses lens={near ? undefined : looks[project.slug].lens} style={{ '--frame': 'var(--look)' }} className="mb-6 h-auto w-full max-w-[17rem]" />
            <span data-morph-title className="w-fit font-display text-4xl font-extrabold leading-none tracking-[-0.025em] text-look">
                {study?.short ?? study?.title ?? project.title}
            </span>
            <span className="mb-6 mt-3 block text-lg leading-snug">{study?.tagline ?? project.summary}</span>
            {metric && (
                <span className="mt-auto block text-base leading-snug text-muted">
                    <strong className="font-extrabold text-ink tnum">{metric.value}</strong> {metric.label}
                </span>
            )}
        </MorphLink>
    );
};

export default ProjectPair;
