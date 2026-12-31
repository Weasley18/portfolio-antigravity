import { motion } from 'framer-motion';
import { maverick, workshops, munsoc } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView, EASE_OUT } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
import { shapes } from '../lib/swarm/shapes';
import PageHeader from '../components/ui/PageHeader';
import CareerTabs from '../components/ui/CareerTabs';

// Maverick 2025, round by round. The bar narrows as the field does.
const RoundRail = ({ steps, reduced }) => (
    <ol className="space-y-2">
        {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
                <motion.li
                    key={s.label}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, ease: EASE_OUT, delay: i * 0.07 }}
                    className="flex items-center gap-4"
                >
                    <span className="w-[4.75rem] shrink-0 text-[15px] text-muted">{s.label}</span>
                    <span className="min-w-0 flex-1">
                        <span className={`flex h-10 items-center whitespace-nowrap px-3 text-[15px] ${last ? 'bg-primary text-on-primary' : 'bg-card'}`} style={{ width: `${100 - i * 13}%` }}>
                            {s.note}
                        </span>
                    </span>
                </motion.li>
            );
        })}
    </ol>
);

const Extracurricular = () => {
    const reduced = usePrefersReducedMotion();
    return (
        <div>
            <PageHeader
                shape={shapes.megaphone}
                title="Pitching, teaching and organising."
                lede="A startup pitch to six angel investors, workshops for 200+ students, and organising roles at MUNSoc."
            >
                <CareerTabs />
            </PageHeader>

            {/* Maverick */}
            <section id="maverick" className="scroll-mt-24 mb-14 grid items-start gap-10 md:mb-16 lg:grid-cols-2 lg:gap-14">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading title={maverick.event} className="!mb-5" />
                    <p className="mb-8 max-w-prose leading-relaxed text-muted">{maverick.body}</p>
                    <dl className="flex gap-10">
                        {[
                            ['3', 'elimination rounds'],
                            ['Top 8', 'finish'],
                            ['6', 'angel investors'],
                        ].map(([v, k]) => (
                            <div key={k}>
                                <dt className="sr-only">{k}</dt>
                                <dd>
                                    <span className="block whitespace-nowrap font-display text-2xl font-extrabold leading-none tracking-[-0.03em]">{v}</span>
                                    <span className="block text-sm text-muted">{k}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>
                <div className="rounded-xl bg-surface p-5 md:p-7">
                    <RoundRail steps={maverick.steps} reduced={reduced} />
                </div>
            </section>

            {/* Workshops */}
            <section id="workshops" className="scroll-mt-24 mb-14 md:mb-16">
                <SectionHeading title="Workshops" />
                <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
                    <motion.div {...revealOnView(reduced)}>
                        <p className="mb-6 font-display text-5xl font-extrabold leading-none tracking-[-0.03em]">
                            {workshops.count}+
                            <span className="mt-1 block font-sans text-base font-normal tracking-normal text-muted">students mentored</span>
                        </p>
                        <p className="max-w-prose leading-relaxed text-muted">{workshops.body}</p>
                    </motion.div>
                    <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="rounded-xl bg-card p-6">
                        <p className="mb-4 text-[15px] text-muted">Topics</p>
                        <ul className="divide-y divide-border">
                            {workshops.topics.map((t) => (
                                <li key={t} className="py-3 title-item first:pt-0 last:pb-0">
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* MUNSoc */}
            <section>
                <SectionHeading title="Organiser" />
                <motion.div {...revealOnView(reduced)} className="rounded-xl bg-card p-6 md:p-8">
                    <h3 className="mb-2 title-item">{munsoc.org}</h3>
                    <p className="max-w-prose leading-relaxed text-muted">{munsoc.body}</p>
                </motion.div>
            </section>
        </div>
    );
};

export default Extracurricular;
