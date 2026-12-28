import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { personalInfo, projects, caseStudies, experience } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { heroBeat, revealOnView } from '../lib/motion';
import PillLink from '../components/ui/PillLink';
import ResumeButton from '../components/ui/ResumeButton';
import StatBadge from '../components/ui/StatBadge';
import SectionHeading from '../components/ui/SectionHeading';
import StickerTag from '../components/ui/StickerTag';
import HeroTerminal from '../components/terminal/HeroTerminal';
import MorphLink from '../components/ui/MorphLink';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import { charge } from '../data/trial';

const flagshipProjects = projects.filter((p) => p.isFlagship);

const Home = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div>
            {/* Hook: one promise, one visual */}
            <section className="grid items-center gap-10 pb-12 pt-2 md:pb-14 md:pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
                <div>
                    <motion.p {...heroBeat(reduced, 0)} className="mb-4 font-mono text-sm text-muted">
                        Software engineer · Bengaluru · Class of 2027
                    </motion.p>
                    <motion.h1
                        {...heroBeat(reduced, 0.08)}
                        className="mb-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]"
                    >
                        I build the backend behind AI products: queues, evals and <span className="text-accent">security gates</span>.
                    </motion.h1>
                    <motion.p {...heroBeat(reduced, 0.16)} className="mb-7 max-w-xl text-lg leading-relaxed text-muted">
                        Final-year Computer Science (Cyber Security) student. Most recently a software engineering intern at Firedesk,
                        shipping Node.js APIs and PostgreSQL schemas for 10+ modules.
                    </motion.p>
                    <motion.div {...heroBeat(reduced, 0.24)} className="flex flex-wrap items-center gap-3">
                        <PillLink to="/fit" variant="solid">
                            Check my fit for your role
                        </PillLink>
                        <PillLink to="/work" variant="outline" icon={false}>
                            Case studies
                        </PillLink>
                        <ResumeButton variant="outline" />
                    </motion.div>
                </div>
                <motion.div {...heroBeat(reduced, 0.32)}>
                    <HeroTerminal />
                </motion.div>
            </section>

            {/* Proof: contest record */}
            <motion.section {...revealOnView(reduced)} aria-label="Competitive programming and hackathons" className="border-y border-border py-8">
                <dl className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
                    {personalInfo.stats.map((stat) => (
                        <div key={stat.label}>
                            <dt className="sr-only">{stat.label}</dt>
                            <dd>
                                <StatBadge value={stat.value} label={stat.label} />
                            </dd>
                        </div>
                    ))}
                </dl>
            </motion.section>

            {/* Work: a spec sheet, one row per case study */}
            <section className="py-14 md:py-16">
                <SectionHeading
                    index="01"
                    kicker="Selected work"
                    title={`${capital(flagshipWords)} systems, written up in full`}
                    aside={`Problem, architecture and the numbers. ${simulationSummary}`}
                />
                <ol className="border-t border-border">
                    {flagshipProjects.map((project, index) => {
                        const cs = caseStudies[project.slug];
                        const metric = cs?.results?.[0];
                        return (
                            <motion.li key={project.slug} {...revealOnView(reduced, { delay: index * 0.05 })} className="border-b border-border">
                                <MorphLink
                                    to={`/work/${project.slug}`}
                                    className="group grid gap-x-8 gap-y-3 py-6 md:grid-cols-[2.5rem_1fr_11rem_8rem] md:items-baseline"
                                >
                                    <span className="font-mono text-sm text-muted tnum">{String(index + 1).padStart(2, '0')}</span>
                                    <span>
                                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                            <span data-morph-title className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-link md:text-[1.75rem]">
                                                {project.title}
                                            </span>
                                            <span className="text-sm text-muted">{project.subtitle}</span>
                                        </span>
                                        <span className="mt-2 block max-w-xl leading-relaxed text-muted">{cs?.tagline || project.summary}</span>
                                        <span className="mt-3 flex flex-wrap gap-1.5">
                                            {project.tags.map((tag) => (
                                                <StickerTag key={tag}>{tag}</StickerTag>
                                            ))}
                                        </span>
                                    </span>
                                    {metric ? (
                                        <span className="md:text-right">
                                            <span className="block font-display text-2xl font-semibold tracking-tight tnum">{metric.value}</span>
                                            <span className="block text-sm leading-snug text-muted">{metric.label}</span>
                                        </span>
                                    ) : (
                                        <span />
                                    )}
                                    <span className="hidden items-center justify-end gap-2 self-center font-mono text-xs text-muted md:flex">
                                        <span className="tnum">{project.date}</span>
                                        <ArrowRight size={16} className="text-link transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                    </span>
                                </MorphLink>
                            </motion.li>
                        );
                    })}
                </ol>
                <div className="mt-6">
                    <PillLink to="/work" variant="outline">
                        All {projects.length} projects
                    </PillLink>
                </div>
            </section>

            {/* Argue with it: the two pages that let a visitor test the claims */}
            <section aria-label="Test me" className="grid border-y border-border md:grid-cols-2 md:divide-x md:divide-border">
                <motion.div {...revealOnView(reduced)} className="flex flex-col items-start py-10 md:py-12 md:pr-10 lg:pr-14">
                    <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">Do I fit your role?</h2>
                    <p className="mb-6 max-w-prose leading-relaxed text-muted">
                        Paste a job description and get the evidence for each requirement, or a plain no. It includes a job I am clearly wrong for, so you can see it say so.
                    </p>
                    <PillLink to="/fit" variant="outline" className="mt-auto">
                        Check a job description
                    </PillLink>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="flex flex-col items-start border-t border-border py-10 md:border-t-0 md:py-12 md:pl-10 lg:pl-14">
                    <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">Or put me on trial</h2>
                    <p className="mb-6 max-w-prose leading-relaxed text-muted">
                        The charge: “{charge}” One side argues against me, the other brings exhibits, and you decide.
                    </p>
                    <PillLink to="/trial" variant="outline" className="mt-auto">
                        Open the court
                    </PillLink>
                </motion.div>
            </section>

            {/* Experience ledger beside the close */}
            <section className="grid items-start gap-12 pt-14 md:pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading index="02" kicker="Experience" title="Where I've shipped" className="!mb-6" />
                    <ul className="border-t border-border">
                        {experience.map((item) => (
                            <li key={item.company} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                                <div>
                                    <p className="font-display text-lg font-semibold tracking-tight">{item.company}</p>
                                    <p className="text-muted">{item.role}</p>
                                </div>
                                <p className="font-mono text-sm text-muted tnum sm:pt-1 sm:text-right">{item.duration}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                        <PillLink to="/experience" variant="text">
                            Experience in detail
                        </PillLink>
                        <PillLink to="/achievements" variant="text">
                            Contests and certifications
                        </PillLink>
                        <PillLink to="/skills" variant="text">
                            Skills, mapped to projects
                        </PillLink>
                    </div>
                </motion.div>

                <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="rounded-lg border border-border bg-surface p-6 md:p-8 lg:mt-14">
                    <div>
                        <p className="mb-3 font-mono text-sm text-muted">Open to internships</p>
                        <h2 className="mb-6 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                            Looking for a team that ships backend and AI systems people rely on.
                        </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <a href={`mailto:${personalInfo.email}`} className="group inline-flex h-11 max-w-full items-center gap-2 rounded-md bg-primary px-4 text-[15px] font-medium text-on-primary transition-colors [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--primary)_88%,black)]">
                            <Mail size={16} aria-hidden="true" className="shrink-0" /> <span className="truncate">{personalInfo.email}</span>
                        </a>
                        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-md border border-border bg-card px-4 text-[15px] font-medium transition-colors hover:border-link hover:text-link">
                            LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
