import { caseStudies } from '../../data/caseStudies';
import { keyStyle, projectKey } from '../../data/keys';
import MorphLink from './MorphLink';

/**
 * A main project as one very large key, in its own colour: letter, name, what
 * it does, and its headline number.
 */
const ProjectCap = ({ project, className = '' }) => {
    const study = caseStudies[project.slug];
    const key = projectKey(project.slug);
    const metric = study?.results?.[0];
    return (
        <MorphLink to={`/work/${project.slug}`} style={keyStyle(key)} className={`cap cap-lg cap-key group flex h-[calc(100%-9px)] flex-col p-5 md:p-6 ${className}`}>
            <span className="mb-8 flex items-start justify-between gap-4 text-base font-bold leading-none">
                <span aria-hidden="true" className="glow text-3xl font-extrabold leading-none">
                    {key.letter}
                </span>
                <span className="pt-1 tnum">{project.date}</span>
            </span>
            <span data-morph-title className="glow w-fit font-display text-6xl font-black leading-[0.82] tracking-[-0.01em] md:text-7xl">
                {study?.short ?? study?.title ?? project.title}
            </span>
            <span className="mb-7 mt-4 block text-lg leading-snug">{study?.tagline ?? project.summary}</span>
            {metric && (
                <span className="mt-auto flex items-end gap-3 border-t-2 rule pt-4">
                    <span className="whitespace-nowrap font-display text-5xl font-black leading-[0.8] tnum">{metric.value}</span>
                    <span className="min-w-0 text-base font-semibold leading-tight">{metric.label}</span>
                </span>
            )}
        </MorphLink>
    );
};

export default ProjectCap;
