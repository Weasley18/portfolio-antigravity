import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, PlayCircle } from 'lucide-react';
import { projects, caseStudies } from '../data';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import ProjectCard from '../components/ui/ProjectCard';
import { tally } from '../lib/swarm/shapes';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import PageHeader from '../components/ui/PageHeader';
import StickerTag from '../components/ui/StickerTag';
import VideoModal from '../components/ui/VideoModal';

const flagshipProjects = projects.filter((p) => p.isFlagship);
const otherProjects = projects.filter((p) => !p.isFlagship);

// All the projects, with the written-up ones in full colour
const COUNT = tally('work', [{ n: projects.length, pale: otherProjects.length }], 3);

const linkClass =
    'inline-flex min-h-[40px] items-center gap-1.5 font-bold underline decoration-2 decoration-current/30 underline-offset-4 hover:decoration-current';

const ProjectRow = ({ project, index, reduced, onVideo }) => (
    <motion.li {...revealOnView(reduced, { delay: index * 0.03 })} className="flex flex-col border-t-[3px] border-ink py-7">
        <div className="flex h-full flex-col">
            <div className="mb-1 flex items-baseline justify-between gap-4">
                <h3 className="title-item !text-[1.35rem]">{project.title}</h3>
                <p className="shrink-0 text-muted tnum">{project.date}</p>
            </div>
            <p className="text-muted">{project.subtitle}</p>
            <p className="mt-2 leading-relaxed text-muted">{project.description[0]}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                    <StickerTag key={tag}>{tag}</StickerTag>
                ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
                {project.slug && caseStudies[project.slug] && (
                    <Link to={`/work/${project.slug}`} className={`${linkClass}`}>
                        Case study <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                )}
                {project.videoPdfLink && (
                    <button type="button" onClick={() => onVideo(project)} className={linkClass}>
                        <PlayCircle size={16} aria-hidden="true" /> Demo video
                    </button>
                )}
                {project.githubRepoLink && (
                    <a href={project.githubRepoLink} target="_blank" rel="noreferrer" className={linkClass}>
                        <Github size={16} aria-hidden="true" /> Source
                    </a>
                )}
                {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className={linkClass}>
                        <ExternalLink size={16} aria-hidden="true" /> Live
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
        <div>
            <PageHeader
                shape={COUNT}
                title={`${projects.length} projects. ${capital(flagshipWords)} of them written up in full.`}
                lede={`The case studies cover the problem, the architecture and the numbers. ${simulationSummary} The rest are earlier builds and hackathon projects.`}
            />

            <ul className="mb-24 grid gap-x-10 gap-y-14 sm:grid-cols-2 md:mb-32 lg:grid-cols-3">
                {flagshipProjects.map((project, i) => (
                    <motion.li key={project.slug} {...revealOnView(reduced, { delay: (i % 3) * 0.05 })}>
                        <ProjectCard project={project} />
                    </motion.li>
                ))}
            </ul>

            <section>
                <SectionHeading title="Other builds" />
                <ul className="grid gap-x-14 md:grid-cols-2">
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
