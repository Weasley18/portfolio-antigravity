import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { personalInfo, projects, experience } from '../data';
import { charge } from '../data/trial';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import { buttonClass } from '../lib/buttonClass';
import Keyboard from '../components/keyboard/Keyboard';
import PillLink from '../components/ui/PillLink';
import ProjectCap from '../components/ui/ProjectCap';
import SectionHeading from '../components/ui/SectionHeading';
import StatBadge from '../components/ui/StatBadge';

const flagshipProjects = projects.filter((p) => p.isFlagship);

const Home = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div>
            <Keyboard />

            {/* The same projects again, for anyone who would rather scroll */}
            <section className="pt-20 md:pt-28">
                <SectionHeading title={`${capital(flagshipWords)} projects, written up in full`} aside={`Problem, architecture and the numbers. ${simulationSummary}`} />
                <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                    {flagshipProjects.map((project, i) => (
                        <motion.li key={project.slug} {...revealOnView(reduced, { delay: (i % 3) * 0.05 })}>
                            <ProjectCap project={project} />
                        </motion.li>
                    ))}
                </ul>
                <div className="mt-8">
                    <PillLink to="/work" variant="outline">
                        All {projects.length} projects
                    </PillLink>
                </div>
            </section>

            {/* The two pages that let a visitor test the claims */}
            <section aria-label="Test me" className="grid gap-5 pt-20 md:grid-cols-[1.6fr_1fr] md:pt-28">
                <motion.div {...revealOnView(reduced)}>
                    <Link to="/fit" className="cap cap-lg group flex h-[calc(100%-9px)] flex-col justify-between gap-10 p-6 md:p-8">
                        <span className="font-display text-6xl font-black leading-[0.85] md:text-8xl">Do I fit your role?</span>
                        <span className="flex items-end justify-between gap-6">
                            <span className="max-w-[34em] text-lg leading-snug">
                                Paste a job description and get the evidence for each requirement, or a plain no. It includes a job I am clearly wrong for, so you can see it say so.
                            </span>
                            <ArrowRight size={26} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })}>
                    <Link to="/trial" className="cap cap-lg cap-solid group flex h-[calc(100%-9px)] flex-col justify-between gap-10 p-6 md:p-8">
                        <span className="font-display text-6xl font-black leading-[0.85] md:text-7xl">Or put me on trial</span>
                        <span className="flex items-end justify-between gap-6">
                            <span className="text-lg leading-snug">The charge: “{charge}” You are the jury.</span>
                            <ArrowRight size={26} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>
                </motion.div>
            </section>

            {/* Where he has worked, and the contest record */}
            <section className="grid items-start gap-12 pt-20 md:pt-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading title="Where I’ve shipped" className="!mb-5" />
                    <ul className="border-t-2 border-border">
                        {experience.map((item) => (
                            <li key={item.company} className="grid gap-1 border-b-2 border-border py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                                <div>
                                    <p className="text-xl font-extrabold tracking-[-0.015em]">{item.company}</p>
                                    <p className="text-muted">{item.role}</p>
                                </div>
                                <p className="text-muted tnum sm:pt-0.5 sm:text-right">{item.duration}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
                        <PillLink to="/experience" variant="text" icon={false}>
                            Experience in detail
                        </PillLink>
                        <PillLink to="/skills" variant="text" icon={false}>
                            Skills, mapped to projects
                        </PillLink>
                    </div>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })}>
                    <SectionHeading title="And competed" className="!mb-5" />
                    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t-2 border-border pt-6">
                        {personalInfo.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt className="sr-only">{stat.label}</dt>
                                <dd>
                                    <StatBadge value={stat.value} label={stat.label} />
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <PillLink to="/achievements" variant="text" icon={false} className="mt-6">
                        Contests and certifications
                    </PillLink>
                </motion.div>
            </section>

            {/* Enter */}
            <motion.section {...revealOnView(reduced)} aria-labelledby="hire-me" className="mt-20 rounded-3xl bg-case p-7 text-case-ink md:mt-28 md:p-12">
                <h2 id="hire-me" className="max-w-[12em] font-display text-6xl font-black leading-[0.86] md:text-8xl">
                    Looking for a team that ships systems people rely on.
                </h2>
                <p className="mt-6 max-w-[36em] text-lg leading-relaxed text-case-muted">I graduate in 2027 and I am open to internships on backend and AI teams. Email is fastest.</p>
                <div className="case mt-8 flex flex-wrap items-center gap-4">
                    <a href={`mailto:${personalInfo.email}`} style={{ '--c': '#ff7452', '--cs': '#b83f22' }} className="cap cap-key inline-flex h-14 max-w-full items-center gap-3 px-6 text-lg font-bold">
                        <Mail size={19} aria-hidden="true" className="glow shrink-0" /> <span className="glow truncate">{personalInfo.email}</span>
                    </a>
                    <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={`${buttonClass('outline')} !h-14 !text-lg`}>
                        LinkedIn
                    </a>
                </div>
            </motion.section>
        </div>
    );
};

export default Home;
