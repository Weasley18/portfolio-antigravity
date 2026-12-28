import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCcw, TriangleAlert, Zap } from 'lucide-react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';

// Key colours by role. Parts that can't be broken are flat plates, not keys.
const TONE = {
    garnet: { '--c': '#ff9a7d', '--cs': '#b84f30' },
    blue: { '--c': '#8cc5ff', '--cs': '#2b6cae' },
    gold: { '--c': '#ffd766', '--cs': '#b07f00' },
    steel: { '--c': '#e4e8ed', '--cs': '#8f99a6' },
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
        <figure className="rounded-2xl bg-case p-4 text-case-ink md:p-6">
            <ol className="case flex flex-col gap-3">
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
                                const ring = live ? (now.tone === 'bad' ? 'outline outline-[3px] outline-offset-2 outline-[#ff7452]' : 'outline outline-[3px] outline-offset-2 outline-white') : '';
                                const cls = `h-full w-full rounded-xl px-3 py-3 text-left md:px-4 ${ring}`;
                                const style = TONE[part.tone] || TONE.steel;
                                const body = (
                                    <>
                                        <span className="flex items-start justify-between gap-2">
                                            <span className="font-extrabold leading-tight md:text-lg md:leading-tight">
                                                {can && <span className="sr-only">Break </span>}
                                                {part.label}
                                            </span>
                                            {can && <Zap size={17} strokeWidth={2.4} aria-hidden="true" className={`js-only mt-0.5 shrink-0`} />}
                                        </span>
                                        {part.note && <span className="mt-1 block text-[15px] leading-snug">{part.note}</span>}
                                    </>
                                );
                                return can ? (
                                    <button key={part.id} type="button" onClick={() => pick(part.id)} aria-pressed={picked === part.id} style={style} className={`cap cap-key ${picked === part.id ? 'down' : ''} ${cls}`}>
                                        {body}
                                    </button>
                                ) : (
                                    <div key={part.id} style={style} className={`flat-key ${cls}`}>
                                        {body}
                                    </div>
                                );
                            })}
                        </motion.li>
                    );
                })}
            </ol>

            {breakable && (
                <div ref={panel} className="js-only mt-5" aria-live="polite">
                    {!picked && (
                        <p className="flex items-center gap-2 text-case-muted">
                            <Zap size={14} aria-hidden="true" className="shrink-0" /> Press a key with this mark to break that part, and see what the system does.
                        </p>
                    )}
                    {picked && (
                        <>
                            <div className="case mb-4 flex flex-wrap gap-2.5">
                                {failures[picked].map((f) => (
                                    <button
                                        key={f.id}
                                        type="button"
                                        aria-pressed={mode?.id === f.id}
                                        onClick={() => start(f)}
                                        className={`cap min-h-[40px] px-3.5 text-left font-bold ${mode?.id === f.id ? 'down' : ''}`}
                                    >
                                        {f.state}
                                    </button>
                                ))}
                                <button type="button" onClick={restore} className="inline-flex min-h-[40px] items-center gap-1.5 px-2 font-bold underline decoration-2 underline-offset-4">
                                    <RotateCcw size={13} aria-hidden="true" /> Restore everything
                                </button>
                            </div>
                            {mode ? (
                                <ol className="space-y-1.5 rounded-xl bg-card p-4 text-ink">
                                    {shown.map((s, i) => (
                                        <li key={i} className="flex gap-3 leading-relaxed">
                                            <span className="w-4 shrink-0 text-right text-muted tnum">{i + 1}</span>
                                            <span className={STEP_TEXT[s.tone] ?? ''}>{s.text}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <p className="text-case-muted">Choose how it fails.</p>
                            )}
                            {done && (
                                <div className="mt-3 flex gap-3 rounded-xl bg-card p-4 text-ink">
                                    {mode.outcome.tone === 'good' ? (
                                        <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ok" />
                                    ) : (
                                        <TriangleAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-warn" />
                                    )}
                                    <div>
                                        <p className="font-extrabold tracking-tight">{mode.outcome.title}</p>
                                        <p className="leading-relaxed text-muted">{mode.outcome.body}</p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
            {caption && <figcaption className="mt-4 text-[15px] text-case-muted">{caption}. Request path runs top to bottom.</figcaption>}
        </figure>
    );
};

export default LayerStack;
