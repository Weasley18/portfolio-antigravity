import { motion } from 'framer-motion';
import { maverick, workshops, munsoc } from '../data';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView, EASE_OUT } from '../lib/motion';
import SectionHeading from '../components/ui/SectionHeading';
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
                    <span className="w-20 shrink-0 font-mono text-xs text-muted">{s.label}</span>
                    <span
                        className={`flex h-9 items-center rounded-md px-3 text-sm ${last ? 'bg-primary text-on-primary' : 'border border-border bg-card'}`}
                        style={{ width: `${100 - i * 14}%` }}
                    >
                        {s.note}
                    </span>
                </motion.li>
            );
        })}
    </ol>
);

const Extracurricular = () => {
    const reduced = usePrefersReducedMotion();
    return (
        <div className="pt-2 md:pt-4">
            <PageHeader
                eyebrow="Extracurricular"
                title="Pitching, teaching and organising."
                lede="A startup pitch to six angel investors, workshops for 200+ students, and organising roles at MUNSoc."
            >
                <CareerTabs />
            </PageHeader>

            {/* 01 · Maverick */}
            <section id="maverick" className="scroll-mt-24 mb-14 grid items-start gap-10 md:mb-16 lg:grid-cols-2 lg:gap-14">
                <motion.div {...revealOnView(reduced)}>
                    <SectionHeading index="01" kicker={maverick.host} title={maverick.event} className="!mb-5" />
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
                                    <span className="block font-display text-3xl font-semibold tracking-tight">{v}</span>
                                    <span className="block text-sm text-muted">{k}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>
                <div className="rounded-lg border border-border bg-surface p-5 md:p-7">
                    <RoundRail steps={maverick.steps} reduced={reduced} />
                </div>
            </section>

            {/* 02 · Workshops */}
            <section id="workshops" className="scroll-mt-24 mb-14 md:mb-16">
                <SectionHeading index="02" kicker="Invited speaker" title="Workshops" />
                <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
                    <motion.div {...revealOnView(reduced)}>
                        <p className="mb-6 font-display text-6xl font-semibold tracking-tight md:text-7xl">
                            {workshops.count}+
                            <span className="mt-1 block font-sans text-base font-normal tracking-normal text-muted">students mentored</span>
                        </p>
                        <p className="max-w-prose leading-relaxed text-muted">{workshops.body}</p>
                    </motion.div>
                    <motion.div {...revealOnView(reduced, { delay: 0.05 })} className="rounded-lg border border-border bg-card p-6">
                        <p className="mb-4 font-mono text-xs text-muted">Topics</p>
                        <ul className="divide-y divide-border">
                            {workshops.topics.map((t) => (
                                <li key={t} className="py-3 font-display text-lg font-semibold tracking-tight first:pt-0 last:pb-0">
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* 03 · MUNSoc */}
            <section>
                <SectionHeading index="03" kicker="Model United Nations Society" title="Organiser" />
                <motion.div {...revealOnView(reduced)} className="rounded-lg border border-border bg-card p-6 md:p-8">
                    <h3 className="mb-2 font-display text-xl font-semibold tracking-tight">{munsoc.org}</h3>
                    <p className="max-w-prose leading-relaxed text-muted">{munsoc.body}</p>
                </motion.div>
            </section>
        </div>
    );
};

export default Extracurricular;
