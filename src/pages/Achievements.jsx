import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { wins, ratings, certifications } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import { shapes } from '../lib/swarm/shapes';
import PageHeader from '../components/ui/PageHeader';
import CareerTabs from '../components/ui/CareerTabs';
import AnimatedValue from '../components/ui/AnimatedValue';

const Achievements = () => {
    const reduced = usePrefersReducedMotion();
    return (
        <div>
            <PageHeader
                shape={shapes.trophy}
                title="Two first places, two contest ratings, 10+ hackathons."
                lede="Competitive programming ratings, contest results and the certifications earned outside the degree."
            >
                <CareerTabs />
            </PageHeader>

            {/* Ratings */}
            <section id="ratings" className="mb-14 scroll-mt-24 md:mb-16">
                <SectionHeading title="Contest ratings" />
                <div className="grid gap-5 md:grid-cols-2">
                    {ratings.map((r, i) => (
                        <motion.div key={r.site} {...revealOnView(reduced, { delay: i * 0.05 })} className="rounded-xl bg-card p-6 md:p-8">
                            <h3 className="title-item">{r.site}</h3>
                            <p className="mt-5 font-display text-5xl font-extrabold leading-none tracking-[-0.03em]">
                                <AnimatedValue value={String(r.rating)} />
                            </p>
                            <p className="mt-2 text-muted">{r.label}</p>
                            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-border pt-5">
                                {r.lines?.map((l) => (
                                    <div key={l.k} className="flex flex-col-reverse">
                                        <dt className="text-[15px] text-muted">{l.k}</dt>
                                        <dd className="title-item tnum">{l.v}</dd>
                                    </div>
                                ))}
                                {r.stars && (
                                    <div className="flex flex-col-reverse">
                                        <dt className="text-[15px] text-muted">{r.stars} stars out of 7</dt>
                                        <dd className="flex h-[1.5625rem] items-center gap-1" aria-hidden="true">
                                            {Array.from({ length: 7 }, (_, k) => (
                                                <Star key={k} size={18} className={k < r.stars ? 'fill-ink text-ink' : 'text-border'} />
                                            ))}
                                        </dd>
                                    </div>
                                )}
                            </dl>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Wins */}
            <section id="results" className="mb-14 scroll-mt-24 md:mb-16">
                <SectionHeading title="Contests and hackathons" />
                <ol className="border-t-[3px] border-ink">
                    {wins.map((t, i) => (
                        <motion.li
                            key={t.id}
                            {...revealOnView(reduced, { delay: i * 0.04 })}
                            className="grid gap-x-8 gap-y-2 border-b-2 border-border py-6 md:grid-cols-[6rem_1fr_9rem] md:items-baseline"
                        >
                            <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] text-accent">{t.rank}</p>
                            <div>
                                <h3 className="title-item">{t.title}</h3>
                                <p className="mb-2 text-muted">{t.org}</p>
                                <p className="max-w-prose leading-relaxed text-muted">{t.body}</p>
                                {t.link && (
                                    <Link to={t.link} className="mt-2 inline-flex items-center gap-1.5 font-semibold text-link underline underline-offset-4 hover:text-accent">
                                        DHENU case study <ArrowRight size={14} aria-hidden="true" />
                                    </Link>
                                )}
                            </div>
                            {t.stat && (
                                <p className="hidden md:block md:text-right">
                                    <span className="title-item tnum">{t.stat}</span> <span className="text-muted md:block">{t.statLabel}</span>
                                </p>
                            )}
                        </motion.li>
                    ))}
                </ol>
            </section>

            {/* Certifications */}
            <section id="certifications" className="scroll-mt-24">
                <SectionHeading title="Coursework outside the degree" />
                <ul className="grid gap-5 md:grid-cols-3">
                    {certifications.map((c, i) => (
                        <motion.li key={c.name} {...revealOnView(reduced, { delay: i * 0.05 })} className="rounded-xl bg-card p-6">
                            <p className="mb-2 text-[15px] text-muted">{c.issuer}</p>
                            <h3 className="mb-2 title-item">{c.name}</h3>
                            <p className="leading-relaxed text-muted">{c.detail}</p>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default Achievements;
