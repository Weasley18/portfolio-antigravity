import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { skills } from '../data';
import { allSkills } from '../lib/skillUsage';
import PageHeader from '../components/ui/PageHeader';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { revealOnView } from '../lib/motion';

const usedCount = allSkills.filter((s) => s.usedIn.length > 0).length;

const Inspector = ({ skill }) => {
    if (!skill) {
        return (
            <div>
                <p className="mb-2 font-display text-lg font-semibold tracking-tight">Pick a skill</p>
                <p className="text-sm leading-relaxed text-muted">
                    Select any skill to see the projects and roles that used it. The number beside a skill is how many.
                </p>
            </div>
        );
    }
    return (
        <div>
            <p className="mb-1 font-mono text-xs text-muted">{skill.category}</p>
            <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">{skill.name}</h2>
            {skill.usedIn.length ? (
                <>
                    <p className="mb-3 text-sm text-muted">
                        Used in {skill.usedIn.length} {skill.usedIn.length === 1 ? 'place' : 'places'}
                    </p>
                    <ul className="space-y-2">
                        {skill.usedIn.map((u) => (
                            <li key={u.title}>
                                <Link
                                    to={u.to}
                                    className="group flex items-center justify-between gap-3 rounded-md border border-border bg-card px-4 py-3 transition-colors hover:border-link/60"
                                >
                                    <span>
                                        <span className="block text-sm font-medium">{u.title}</span>
                                        <span className="block font-mono text-xs text-muted">{u.kind === 'project' ? 'Case study' : 'Experience'}</span>
                                    </span>
                                    <ArrowRight size={15} aria-hidden="true" className="shrink-0 text-link transition-transform group-hover:translate-x-0.5" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </>
            ) : (
                <p className="text-sm leading-relaxed text-muted">
                    Part of the everyday toolkit: coursework, contests and the smaller builds on the Work page.
                </p>
            )}
        </div>
    );
};

const Skills = () => {
    const reduced = usePrefersReducedMotion();
    const [params, setParams] = useSearchParams();
    const selected = allSkills.find((s) => s.name === params.get('skill')) || null;

    const choose = (skill) => {
        const next = new URLSearchParams(params);
        if (!skill || selected?.name === skill.name) next.delete('skill');
        else next.set('skill', skill.name);
        setParams(next, { replace: true });
    };

    return (
        <div className="pt-2 md:pt-4">
            <PageHeader
                eyebrow="Skills"
                title="Every skill, traced to where it was used."
                lede={`${allSkills.length} skills across ${Object.keys(skills).length} areas. ${usedCount} of them appear in a case study or a role, and selecting one shows exactly which.`}
            />

            <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
                <div className="border-t border-border">
                    {Object.keys(skills).map((cat, ci) => {
                        const list = allSkills.filter((s) => s.category === cat);
                        return (
                            <motion.section
                                key={cat}
                                {...revealOnView(reduced, { delay: ci * 0.03 })}
                                aria-labelledby={`cat-${ci}`}
                                className="grid gap-4 border-b border-border py-7 md:grid-cols-[13rem_1fr] md:gap-8"
                            >
                                <div>
                                    <h2 id={`cat-${ci}`} className="font-display text-lg font-semibold tracking-tight">
                                        {cat}
                                    </h2>
                                    <p className="font-mono text-xs text-muted">{list.length} skills</p>
                                </div>
                                <div>
                                    <ul className="flex flex-wrap gap-2">
                                        {list.map((s) => {
                                            const on = selected?.name === s.name;
                                            return (
                                                <li key={s.name}>
                                                    <button
                                                        type="button"
                                                        onClick={() => choose(s)}
                                                        aria-pressed={on}
                                                        className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition-colors ${
                                                            on ? 'border-link bg-tint text-ink' : 'border-border text-ink hover:border-link/60'
                                                        }`}
                                                    >
                                                        {s.name}
                                                        {s.usedIn.length > 0 && (
                                                            <span className="font-mono text-xs text-muted tnum" aria-label={`used in ${s.usedIn.length}`}>
                                                                {s.usedIn.length}
                                                            </span>
                                                        )}
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    {selected?.category === cat && (
                                        <div className="mt-5 rounded-lg border border-border bg-surface p-5 lg:hidden" aria-live="polite">
                                            <Inspector skill={selected} />
                                        </div>
                                    )}
                                </div>
                            </motion.section>
                        );
                    })}
                </div>

                <aside className="sticky top-24 hidden rounded-lg border border-border bg-surface p-6 lg:block" aria-live="polite">
                    <Inspector skill={selected} />
                </aside>
            </div>
        </div>
    );
};

export default Skills;
