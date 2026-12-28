import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, PlayCircle } from 'lucide-react';
import { projects, caseStudies } from '../data';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import MorphLink from '../components/ui/MorphLink';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import PageHeader from '../components/ui/PageHeader';
import StickerTag from '../components/ui/StickerTag';
import NotebookCard from '../components/ui/NotebookCard';
import VideoModal from '../components/ui/VideoModal';

const flagshipProjects = projects.filter((p) => p.isFlagship);
const otherProjects = projects.filter((p) => !p.isFlagship);

const linkClass =
    'inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-link';

const FlagshipCard = ({ project, index, reduced }) => {
    const cs = caseStudies[project.slug];
    const results = cs?.results?.slice(0, 2) || [];

    return (
        <motion.li {...revealOnView(reduced, { delay: index * 0.05 })}>
            <NotebookCard as={MorphLink} to={`/work/${project.slug}`} interactive className="flex h-full flex-col p-6 md:p-8">
                <div className="mb-5 flex items-baseline justify-between gap-4 font-mono text-xs text-muted">
                    <span className="tnum">{String(index + 1).padStart(2, '0')}</span>
                    <span className="tnum">{project.date}</span>
                </div>
                <h3 data-morph-title className="w-fit font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-link md:text-3xl">{project.title}</h3>
                <p className="mb-3 text-sm text-muted">{project.subtitle}</p>
                <p className="mb-6 leading-relaxed">{cs?.tagline || project.summary}</p>
                {results.length > 0 && (
                    <dl className="mb-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
                        {results.map((r) => (
                            <div key={r.label}>
                                <dt className="sr-only">{r.label}</dt>
                                <dd>
                                    <span className="block font-display text-xl font-semibold tracking-tight tnum">{r.value}</span>
                                    <span className="block text-sm leading-snug text-muted">{r.label}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <span className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <StickerTag key={tag}>{tag}</StickerTag>
                        ))}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-link">
                        Case study <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                </div>
            </NotebookCard>
        </motion.li>
    );
};

const ProjectRow = ({ project, index, reduced, onVideo }) => (
    <motion.li {...revealOnView(reduced, { delay: index * 0.03 })} className="flex flex-col border-t border-border py-6">
        <div className="flex h-full flex-col">
            <div className="mb-1 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="shrink-0 font-mono text-xs text-muted tnum">{project.date}</p>
            </div>
            <p className="text-sm text-muted">{project.subtitle}</p>
            <p className="mt-2 leading-relaxed text-muted">{project.description[0]}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                    <StickerTag key={tag}>{tag}</StickerTag>
                ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
                {project.slug && caseStudies[project.slug] && (
                    <Link to={`/work/${project.slug}`} className={`${linkClass} !text-link font-medium`}>
                        Case study <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                )}
                {project.videoPdfLink && (
                    <button type="button" onClick={() => onVideo(project)} className={linkClass}>
                        <PlayCircle size={13} aria-hidden="true" /> Demo video
                    </button>
                )}
                {project.githubRepoLink && (
                    <a href={project.githubRepoLink} target="_blank" rel="noreferrer" className={linkClass}>
                        <Github size={13} aria-hidden="true" /> Source
                    </a>
                )}
                {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className={linkClass}>
                        <ExternalLink size={13} aria-hidden="true" /> Live
                    </a>
                )}
            </div>
        </div>
    </motion.li>
);

const Work = () => {
    const reduced = usePrefersReducedMotion();
    const [video, setVideo] = useState(null);

    return (
        <div className="pt-2 md:pt-4">
            <PageHeader
                eyebrow="Work"
                title={`${projects.length} projects. ${capital(flagshipWords)} of them written up in full.`}
                lede={`The case studies cover the problem, the architecture and the numbers. ${simulationSummary} The rest are earlier builds and hackathon projects.`}
            />

            <section className="mb-14 md:mb-16">
                <SectionHeading index="01" kicker="Case studies" title="Flagship projects" />
                <ul className="grid gap-5 md:grid-cols-2">
                    {flagshipProjects.map((project, index) => (
                        <FlagshipCard key={project.slug} project={project} index={index} reduced={reduced} />
                    ))}
                </ul>
            </section>

            <section>
                <SectionHeading index="02" kicker="Archive" title="Other builds" />
                <ul className="grid gap-x-10 border-b border-border md:grid-cols-2">
                    {otherProjects.map((project, index) => (
                        <ProjectRow key={project.title} project={project} index={index} reduced={reduced} onVideo={setVideo} />
                    ))}
                </ul>
            </section>

            <AnimatePresence>
                {video && <VideoModal link={video.videoPdfLink} title={`${video.title} demo`} onClose={() => setVideo(null)} />}
            </AnimatePresence>
        </div>
    );
};

export default Work;
