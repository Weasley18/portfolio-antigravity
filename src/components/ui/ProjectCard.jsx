import { useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/caseStudies';
import { shapes } from '../../lib/swarm/shapes';
import Swarm from './Swarm';

/** A main project. Point at it, or tab to it, and the dots fly over. */
const ProjectCard = ({ project, small = false }) => {
    const [near, setNear] = useState(false);
    const study = caseStudies[project.slug];
    const metric = study?.results?.[0];
    return (
        <Link
            to={`/work/${project.slug}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(true)}
            onPointerLeave={() => setNear(false)}
            onFocus={(e) => e.target.matches(':focus-visible') && setNear(true)}
            onBlur={() => setNear(false)}
            className="press press-lg flex h-full flex-col pt-7"
        >
            <Swarm shape={shapes[project.slug]} auto={false} want={near} grain={small ? 28 : 38} className={`swarm-waits w-full ${small ? 'mb-6 h-28' : 'mb-8 h-44'}`} />
            <span className={`title-name w-fit ${small ? 'text-xl' : 'text-[1.7rem]'}`}>{study?.short ?? study?.title ?? project.title}</span>
            <span className={`mt-3 block leading-snug ${small ? '' : 'mb-5 text-lg'}`}>{study?.tagline ?? project.summary}</span>
            {metric && !small && (
                <span className="mt-auto block text-base leading-snug">
                    <strong className="font-bold tnum">{metric.value}</strong> {metric.label}
                </span>
            )}
        </Link>
    );
};

export default ProjectCard;
