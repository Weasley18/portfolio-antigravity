import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { trophies, ratings, certifications } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import { shapes } from '../lib/swarm/shapes';
import PageHeader from '../components/ui/PageHeader';
import CareerTabs from '../components/ui/CareerTabs';
import AnimatedValue from '../components/ui/AnimatedValue';

const wins = trophies.filter((t) => t.rank === '1st' || t.id === 'hackathons');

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
                            <div className="mb-6 flex items-start justify-between gap-4">
                                <h3 className="title-item">{r.site}</h3>
                                {r.stars && (
                                    <span className="flex gap-0.5" role="img" aria-label={`${r.stars} of 7 stars`}>
                                        {Array.from({ length: 7 }, (_, k) => (
                                            <Star key={k} size={14} aria-hidden="true" className={k < r.stars ? 'fill-ink text-ink' : 'text-border'} />
                                        ))}
                                    </span>
                                )}
                            </div>
                            <p className="mb-6 font-display text-4xl font-extrabold leading-none tracking-[-0.05em]">
                                <AnimatedValue value={String(r.rating)} />
                            </p>
                            <dl className="grid grid-cols-3 gap-3 border-t border-border pt-4">
                                {r.lines.map((l) => (
                                    <div key={l.k}>
                                        <dt className="mb-1 text-xs text-muted">{l.k}</dt>
                                        <dd className="title-item tnum">{l.v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Wins */}
            <section id="results" className="mb-14 scroll-mt-24 md:mb-16">
                <SectionHeading title="Contests and hackathons" />
                <ol className="border-t border-border">
                    {wins.map((t, i) => (
                        <motion.li
                            key={t.id}
                            {...revealOnView(reduced, { delay: i * 0.04 })}
                            className="grid gap-x-8 gap-y-2 border-b border-border py-6 md:grid-cols-[6rem_1fr_9rem] md:items-baseline"
                        >
                            <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.05em] text-accent">{t.rank}</p>
                            <div>
                                <h3 className="title-item">{t.title}</h3>
                                <p className="mb-2 text-sm text-muted">{t.org}</p>
                                <p className="max-w-prose leading-relaxed text-muted">{t.body}</p>
                                {t.link && (
                                    <Link to={t.link} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-link hover:underline">
                                        DHENU case study <ArrowRight size={14} aria-hidden="true" />
                                    </Link>
                                )}
                            </div>
                            {t.stat !== t.rank ? (
                                <p className="md:text-right">
                                    <span className="title-item tnum">{t.stat}</span>
                                    <span className="block text-sm text-muted">{t.statLabel}</span>
                                </p>
                            ) : (
                                <span />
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
                            <p className="text-sm leading-relaxed text-muted">{c.detail}</p>
                        </motion.li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default Achievements;
