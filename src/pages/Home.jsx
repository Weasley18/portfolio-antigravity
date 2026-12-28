import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { personalInfo, projects, experience } from '../data';
import { charge } from '../data/trial';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import { buttonClass } from '../lib/buttonClass';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import useHydrated from '../lib/useHydrated';
import EyeChart from '../components/home/EyeChart';
import Look from '../components/home/Look';
import Glasses from '../components/ui/Glasses';
import PillLink from '../components/ui/PillLink';
import ProjectPair from '../components/ui/ProjectPair';
import SectionHeading from '../components/ui/SectionHeading';
import StatBadge from '../components/ui/StatBadge';

const Terminal = lazy(() => import('../components/terminal/Terminal'));
const flagshipProjects = projects.filter((p) => p.isFlagship);

const Home = () => {
    const reduced = usePrefersReducedMotion();
    const hydrated = useHydrated();
    const [pleased, setPleased] = useState(false);

    return (
        <div className="-mt-2">
            <Look />

            {/* The optician's shelf */}
            <section className="pt-14 md:pt-20">
                <SectionHeading title={`${capital(flagshipWords)} pairs, one per project`} aside={`The problem, the architecture and the numbers. ${simulationSummary}`} />
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {flagshipProjects.map((project, i) => (
                        <motion.li key={project.slug} {...revealOnView(reduced, { delay: (i % 3) * 0.05 })}>
                            <ProjectPair project={project} />
                        </motion.li>
                    ))}
                </ul>
                <div className="mt-8">
                    <PillLink to="/work" variant="outline">
                        All {projects.length} projects
                    </PillLink>
                </div>
            </section>

            {/* Two pages that let a visitor test the claims */}
            <section aria-label="Test me" className="grid gap-5 pt-20 md:pt-28 lg:grid-cols-[1.7fr_1fr]">
                <motion.div {...revealOnView(reduced)}>
                    <EyeChart />
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })}>
                    <Link to="/trial" className="press press-lg press-solid flex h-full flex-col justify-between gap-10 p-7 pb-10 [&:hover]:!bg-ink [&:hover]:!text-card md:p-9 md:pb-12">
                        <Glasses lens={['For', 'Not']} style={{ '--frame': 'var(--card)', '--tint-light': '#6a2bd9' }} className="h-auto w-full max-w-[15rem]" />
                        <span>
                            <span className="block font-display text-4xl font-extrabold leading-none tracking-[-0.025em] md:text-5xl">Or see both sides</span>
                            <span className="mt-4 block text-lg leading-snug">I am on trial. The charge: “{charge}” Two lawyers argue it, and you are the jury.</span>
                        </span>
                    </Link>
                </motion.div>
            </section>

            {/* The results log, and the terminal it lives in */}
            <section className="grid items-center gap-x-16 gap-y-8 pt-20 md:pt-28 lg:grid-cols-[1fr_1.4fr]">
                <motion.div {...revealOnView(reduced)}>
                    <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] md:text-5xl">Read the small print</h2>
                    <p className="mt-5 max-w-[30em] text-lg leading-relaxed text-muted">
                        These are my results with the gaps left in. Each row links to the page that explains it. It is a working terminal too, so press <kbd className="font-mono">/</kbd> anywhere on this page and type <span className="font-mono">help</span>.
                    </p>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="h-[25rem] min-w-0 [@media(pointer:coarse)]:h-[29rem]">
                    {hydrated ? (
                        <Suspense fallback={<div className="h-full rounded-2xl bg-case" aria-busy="true" aria-label="Loading the terminal" />}>
                            <Terminal />
                        </Suspense>
                    ) : (
                        <div className="h-full rounded-2xl bg-case" />
                    )}
                </motion.div>
            </section>

            {/* Where he has worked, and the contest record */}
            <section className="grid items-start gap-12 pt-20 md:pt-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading title="Where I’ve worked" className="!mb-5" />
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

            <motion.section {...revealOnView(reduced)} aria-labelledby="hire-me" className="pt-24 text-center md:pt-32">
                <Glasses lens={pleased ? ['^', '^'] : undefined} className="mx-auto h-auto w-56 md:w-72" />
                <h2 id="hire-me" className="mx-auto mt-8 max-w-[14em] font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">
                    Looking for a backend or AI team
                </h2>
                <p className="mx-auto mt-5 max-w-[32em] text-lg leading-relaxed text-muted">I graduate in 2027 and I am open to internships. Email is fastest.</p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3" onPointerEnter={() => setPleased(true)} onPointerLeave={() => setPleased(false)} onFocus={() => setPleased(true)} onBlur={() => setPleased(false)}>
                    <a href={`mailto:${personalInfo.email}`} className={`${buttonClass('solid')} !h-14 max-w-full !text-lg`}>
                        <Mail size={19} aria-hidden="true" className="shrink-0" /> <span className="truncate">{personalInfo.email}</span>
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
