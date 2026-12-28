import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCcw, TriangleAlert, Zap } from 'lucide-react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';

const TONE = {
    blue: 'border-l-primary',
    garnet: 'border-l-accent',
    gold: 'border-l-warn',
    steel: 'border-l-muted',
};
const STEP_TEXT = { bad: 'text-accent', warn: 'text-warn', good: 'text-ok' };
const STEP_MS = 950;

/**
 * A layered architecture diagram: the request enters at the top layer and
 * each row below is one tier of the system. Built from a case study's
 * `exploded.parts` (grouped by `stage`, top stage first).
 *
 * Parts with an entry in `failures` can be broken. The steps then light up
 * the part they happen in. With reduced motion the whole list shows at once.
 */
const LayerStack = ({ parts = [], caption, failures = {} }) => {
    const reduced = usePrefersReducedMotion();
    const stages = [...new Set(parts.map((p) => p.stage))].sort((a, b) => a - b);
    const breakable = Object.keys(failures).length > 0;
    const [picked, setPicked] = useState(null); // part id
    const [mode, setMode] = useState(null); // failure
    const [step, setStep] = useState(0);
    const panel = useRef(null);

    useEffect(() => {
        if (!mode || step >= mode.steps.length) return undefined;
        const t = setTimeout(() => setStep((s) => (reduced ? mode.steps.length : s + 1)), reduced ? 0 : step === 0 ? 250 : STEP_MS);
        return () => clearTimeout(t);
    }, [mode, step, reduced]);

    const start = (failure) => {
        setMode(failure);
        setStep(0);
    };
    const pick = (id) => {
        setPicked(id);
        // One way to break it: break it. Several: let the visitor choose.
        if (failures[id].length === 1) start(failures[id][0]);
        else setMode(null);
    };
    const restore = () => {
        setPicked(null);
        setMode(null);
        setStep(0);
    };

    const shown = mode ? mode.steps.slice(0, step) : [];
    const now = shown[shown.length - 1];
    const done = mode && step >= mode.steps.length;

    return (
        <figure className="rounded-lg border border-border bg-surface p-4 md:p-6">
            <ol className="flex flex-col gap-2">
                {stages.map((stage, i) => {
                    const row = parts.filter((p) => p.stage === stage).sort((a, b) => a.pos[0] - b.pos[0]);
                    return (
                        <motion.li
                            key={stage}
                            initial={reduced ? false : { opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.35, ease: EASE_OUT, delay: i * 0.08 }}
                            className="grid gap-2"
                            style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
                        >
                            {row.map((part) => {
                                const can = Boolean(failures[part.id]);
                                const live = now?.at === part.id;
                                const ring = live ? (now.tone === 'bad' ? 'border-accent bg-accent-tint' : 'border-link bg-tint') : 'border-border bg-card';
                                const cls = `rounded-md border border-l-[3px] px-3 py-2.5 text-left transition-colors md:px-4 ${ring} ${TONE[part.tone] || TONE.steel}`;
                                const body = (
                                    <>
                                        <span className="flex items-start justify-between gap-2">
                                            <span className="text-sm font-medium leading-tight md:text-[15px]">
                                                {can && <span className="sr-only">Break </span>}
                                                {part.label}
                                            </span>
                                            {can && <Zap size={14} aria-hidden="true" className={`js-only mt-0.5 shrink-0 ${picked === part.id ? 'text-accent' : 'text-muted'}`} />}
                                        </span>
                                        {part.note && <span className="mt-0.5 block font-mono text-xs leading-snug text-muted">{part.note}</span>}
                                    </>
                                );
                                return can ? (
                                    <button key={part.id} type="button" onClick={() => pick(part.id)} aria-pressed={picked === part.id} className={`${cls} hover:border-link`}>
                                        {body}
                                    </button>
                                ) : (
                                    <div key={part.id} className={cls}>
                                        {body}
                                    </div>
                                );
                            })}
                        </motion.li>
                    );
                })}
            </ol>

            {breakable && (
                <div ref={panel} className="js-only mt-4 border-t border-border pt-4" aria-live="polite">
                    {!picked && (
                        <p className="flex items-center gap-2 text-sm text-muted">
                            <Zap size={14} aria-hidden="true" className="shrink-0" /> Pick a part with this mark to break it, and see what the system does.
                        </p>
                    )}
                    {picked && (
                        <>
                            <div className="mb-3 flex flex-wrap gap-2">
                                {failures[picked].map((f) => (
                                    <button
                                        key={f.id}
                                        type="button"
                                        aria-pressed={mode?.id === f.id}
                                        onClick={() => start(f)}
                                        className={`min-h-[36px] rounded-md border px-3 text-sm font-medium transition-colors ${mode?.id === f.id ? 'border-accent bg-accent-tint' : 'border-border bg-card hover:border-link'}`}
                                    >
                                        {f.state}
                                    </button>
                                ))}
                                <button type="button" onClick={restore} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 text-sm text-link underline-offset-4 hover:underline">
                                    <RotateCcw size={13} aria-hidden="true" /> Restore everything
                                </button>
                            </div>
                            {mode ? (
                                <ol className="space-y-1.5 rounded-md border border-border bg-card p-4">
                                    {shown.map((s, i) => (
                                        <li key={i} className="flex gap-3 text-sm leading-relaxed">
                                            <span className="w-4 shrink-0 text-right font-mono text-xs leading-relaxed text-muted tnum">{i + 1}</span>
                                            <span className={STEP_TEXT[s.tone] ?? ''}>{s.text}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <p className="text-sm text-muted">Choose how it fails.</p>
                            )}
                            {done && (
                                <div className="mt-3 flex gap-3 rounded-md border border-border bg-card p-4">
                                    {mode.outcome.tone === 'good' ? (
                                        <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ok" />
                                    ) : (
                                        <TriangleAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-warn" />
                                    )}
                                    <div>
                                        <p className="font-display font-semibold tracking-tight">{mode.outcome.title}</p>
                                        <p className="text-sm leading-relaxed text-muted">{mode.outcome.body}</p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
            {caption && <figcaption className="mt-4 font-mono text-xs text-muted">{caption}. Request path runs top to bottom.</figcaption>}
        </figure>
    );
};

export default LayerStack;
