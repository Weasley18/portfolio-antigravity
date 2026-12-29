import { lazy, Suspense, useMemo, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { personalInfo, projects, experience } from '../data';
import { charge } from '../data/trial';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import { buttonClass } from '../lib/buttonClass';
import { capital, flagshipWords, simulationSummary } from '../lib/simulations';
import { wordStore } from '../lib/stores';
import { scales, shapes, spell } from '../lib/swarm/shapes';
import useHydrated from '../lib/useHydrated';
import Hero from '../components/home/Hero';
import Story from '../components/home/Story';
import PillLink from '../components/ui/PillLink';
import SectionHeading from '../components/ui/SectionHeading';
import StatBadge from '../components/ui/StatBadge';
import Swarm from '../components/ui/Swarm';
import Dots from '../components/ui/Dots';

const Terminal = lazy(() => import('../components/terminal/Terminal'));

const BOTH_SIDES = scales(-0.5);

/** One of the two pages that let a visitor test the claims. */
const Test = ({ to, shape, title, children }) => {
    const [near, setNear] = useState(false);
    return (
        <Link to={to} onPointerEnter={(e) => e.pointerType === 'mouse' && setNear(true)} onPointerLeave={() => setNear(false)} className="press press-lg flex h-full flex-col pt-8">
            <Swarm shape={shape} auto={false} want={near} className="swarm-waits mb-9 h-52 md:h-64" />
            <span className="title-section">{title}</span>
            <span className="mt-4 block max-w-[34em] text-lg leading-snug">{children}</span>
        </Link>
    );
};

const Home = () => {
    const reduced = usePrefersReducedMotion();
    const hydrated = useHydrated();
    const [writing, setWriting] = useState(false);
    const word = useSyncExternalStore(wordStore.subscribe, wordStore.get, wordStore.getServer);
    const said = useMemo(() => (word ? spell(word) : shapes.prompt), [word]);

    return (
        <div className="-mt-6 md:-mt-8">
            <Hero />

            {/* Each project in turn, with the dots following along */}
            <section className="pt-16 md:pt-24">
                <SectionHeading title={`${capital(flagshipWords)} projects, written up in full`} aside={`The problem, the architecture and the numbers. ${simulationSummary}`} className="!mb-2" />
                <Story />
                <PillLink to="/work" variant="outline" className="mt-2">
                    All {projects.length} projects
                </PillLink>
            </section>

            {/* Two pages that let a visitor test the claims */}
            <section aria-label="Test me" className="grid gap-x-14 gap-y-14 pt-24 md:grid-cols-2 md:pt-32">
                <motion.div {...revealOnView(reduced)}>
                    <Test to="/fit" shape={shapes.ask} title="Do I fit your role?">
                        Paste a job description and get the evidence for each requirement, or a plain no. It includes a job I am clearly wrong for, so you can see it say so.
                    </Test>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })}>
                    <Test to="/trial" shape={BOTH_SIDES} title="Or hear both sides">
                        I am on trial. The charge: “{charge}” Two lawyers argue it, and you are the jury.
                    </Test>
                </motion.div>
            </section>

            {/* The results log, and the terminal it lives in */}
            <section className="grid items-center gap-x-16 gap-y-10 pt-24 md:pt-32 lg:grid-cols-[1fr_1.35fr]">
                <motion.div {...revealOnView(reduced)}>
                    <Swarm shape={said} want={Boolean(word)} className="mb-9 h-32 md:h-44">
                        <Dots shape={shapes.prompt} />
                    </Swarm>
                    <h2 className="title-section">The numbers, with the gaps left in</h2>
                    <p className="mt-5 max-w-[32em] text-lg leading-relaxed text-muted">
                        Each row links to the page that explains it. It is a working terminal too: press <kbd className="font-mono">/</kbd> anywhere on this page and type <span className="font-mono">help</span>. Try{' '}
                        <span className="font-mono">spell</span> and your name.
                    </p>
                </motion.div>
                <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="h-[25rem] min-w-0 [@media(pointer:coarse)]:h-[29rem]">
                    {hydrated ? (
                        <Suspense fallback={<div className="h-full bg-case" aria-busy="true" aria-label="Loading the terminal" />}>
                            <Terminal />
                        </Suspense>
                    ) : (
                        <div className="h-full bg-case" />
                    )}
                </motion.div>
            </section>

            {/* Where he has worked, and the contest record */}
            <section className="grid items-start gap-12 pt-24 md:pt-32 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading title="Where I’ve worked" className="!mb-5" />
                    <ul className="border-t-[3px] border-ink">
                        {experience.map((item) => (
                            <li key={item.company} className="grid gap-1 border-b-2 border-border py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                                <div>
                                    <p className="title-item">{item.company}</p>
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
                    <SectionHeading title="Contests" className="!mb-5" />
                    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t-[3px] border-ink pt-6">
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

            <motion.section {...revealOnView(reduced)} aria-labelledby="hire-me" className="pt-24 md:pt-36">
                <Swarm shape={writing ? shapes.envelope : shapes.hello} className="h-[clamp(8rem,24vw,20rem)]" />
                <div className="mt-10 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[1fr_auto]">
                    <div>
                        <h2 id="hire-me" className="title-page">
                            I’m looking for a backend or AI team.
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-muted">I graduate in 2027 and I am open to internships. Email is fastest.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3" onPointerEnter={() => setWriting(true)} onPointerLeave={() => setWriting(false)} onFocus={() => setWriting(true)} onBlur={() => setWriting(false)}>
                        <a href={`mailto:${personalInfo.email}`} className={`${buttonClass('solid')} !h-14 max-w-full !text-lg`}>
                            <Mail size={19} aria-hidden="true" className="shrink-0" /> <span className="truncate">{personalInfo.email}</span>
                        </a>
                        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className={`${buttonClass('outline')} !h-14 !text-lg`}>
                            LinkedIn
                        </a>
                    </div>
                </div>
            </motion.section>
        </div>
    );
};

export default Home;
