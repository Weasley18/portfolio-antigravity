import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCcw, TriangleAlert, Zap } from 'lucide-react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';
import { burst } from '../../lib/swarm/places';
import { shapes } from '../../lib/swarm/shapes';
import Swarm from '../ui/Swarm';

const STEP_TEXT = { bad: 'text-accent', warn: 'text-warn', good: 'text-ok' };
const STEP_MS = 950;

/**
 * A layered architecture diagram: the request enters at the top layer and
 * each row below is one tier of the system. Built from a case study's
 * `exploded.parts` (grouped by `stage`, top stage first).
 *
 * Parts with an entry in `failures` can be broken. The steps then light up
 * the part they happen in. The dots are the request: they travel to that part,
 * fly apart where it fails, and end as a tick or a warning. With reduced motion
 * the whole list shows at once.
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
    const live = done ? null : now?.at;

    // Move the request to the part that has it. It rests on the top right corner.
    const list = useRef(null);
    const request = useRef(null);
    useEffect(() => {
        const part = live && list.current?.querySelector(`[data-part="${live}"]`);
        if (!part) {
            request.current.removeAttribute('style');
            return;
        }
        const [box, from] = [part.getBoundingClientRect(), list.current.parentElement.getBoundingClientRect()];
        Object.assign(request.current.style, { left: `${box.right - from.left - 46}px`, top: `${box.top - from.top - 22}px`, right: 'auto', width: '52px', height: '52px' });
        if (now.tone === 'bad') burst(0.8);
    }, [live, now]);
    const shape = done ? (mode.outcome.tone === 'good' ? shapes.tick : shapes.bang) : shapes.request;

    return (
        <figure className="relative mt-16 border-t-[3px] border-ink bg-card p-4 pt-8 md:mt-20 md:p-6 md:pt-10">
            <div ref={request} className="pointer-events-none absolute -top-12 right-4 z-10 h-20 w-20 md:-top-14 md:right-6 md:h-24 md:w-24">
                <Swarm shape={shape} want={Boolean(mode)} className="h-full" />
            </div>
            <ol ref={list} className="flex flex-col gap-3">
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
                                const hit = live === part.id;
                                const ring = hit ? (now.tone === 'bad' ? '!bg-accent-tint !text-ink outline outline-[3px] outline-offset-2 outline-accent' : '!bg-tint !text-ink outline outline-[3px] outline-offset-2 outline-link') : '';
                                const cls = `h-full w-full px-3 py-3 text-left md:px-4 ${ring}`;
                                const body = (
                                    <>
                                        <span className="flex items-start justify-between gap-2">
                                            <span className="font-bold leading-tight md:text-lg md:leading-tight">
                                                {can && <span className="sr-only">Break </span>}
                                                {part.label}
                                            </span>
                                            {can && <Zap size={17} strokeWidth={2.4} aria-hidden="true" className={`js-only mt-0.5 shrink-0`} />}
                                        </span>
                                        {part.note && <span className="mt-1 block text-[15px] leading-snug">{part.note}</span>}
                                    </>
                                );
                                return can ? (
                                    <button key={part.id} type="button" onClick={() => pick(part.id)} aria-pressed={picked === part.id} data-part={part.id} className={`press ${picked === part.id && !hit ? 'press-solid' : ''} ${cls}`}>
                                        {body}
                                    </button>
                                ) : (
                                    <div key={part.id} data-part={part.id} className={`border-2 border-transparent bg-surface ${cls}`}>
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
                        <p className="flex items-center gap-2 text-muted">
                            <Zap size={14} aria-hidden="true" className="shrink-0" /> Press a part with this mark to break it. The dots are the request, so watch where they go.
                        </p>
                    )}
                    {picked && (
                        <>
                            <div className="mb-4 flex flex-wrap gap-2.5">
                                {failures[picked].map((f) => (
                                    <button
                                        key={f.id}
                                        type="button"
                                        aria-pressed={mode?.id === f.id}
                                        onClick={() => start(f)}
                                        className={`press min-h-[42px] px-3.5 py-1.5 text-left font-bold leading-tight ${mode?.id === f.id ? 'press-solid' : ''}`}
                                    >
                                        {f.state}
                                    </button>
                                ))}
                                <button type="button" onClick={restore} className="inline-flex min-h-[40px] items-center gap-1.5 px-2 font-bold underline decoration-2 underline-offset-4">
                                    <RotateCcw size={13} aria-hidden="true" /> Restore everything
                                </button>
                            </div>
                            {mode ? (
                                <ol className="space-y-1.5 rounded-xl bg-surface p-4">
                                    {shown.map((s, i) => (
                                        <li key={i} className="flex gap-3 leading-relaxed">
                                            <span className="w-4 shrink-0 text-right text-muted tnum">{i + 1}</span>
                                            <span className={STEP_TEXT[s.tone] ?? ''}>{s.text}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <p className="text-muted">Choose how it fails.</p>
                            )}
                            {done && (
                                <div className="mt-3 flex gap-3 rounded-xl bg-surface p-4">
                                    {mode.outcome.tone === 'good' ? (
                                        <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ok" />
                                    ) : (
                                        <TriangleAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-warn" />
                                    )}
                                    <div>
                                        <p className="title-item !text-base">{mode.outcome.title}</p>
                                        <p className="leading-relaxed text-muted">{mode.outcome.body}</p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
            {caption && <figcaption className="mt-4 text-[15px] text-muted">{caption}. Request path runs top to bottom.</figcaption>}
        </figure>
    );
};

export default LayerStack;
