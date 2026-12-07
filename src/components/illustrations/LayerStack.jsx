import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';

const TONE = {
    blue: 'border-l-primary',
    garnet: 'border-l-accent',
    gold: 'border-l-warn',
    steel: 'border-l-muted',
};

/**
 * A layered architecture diagram: the request enters at the top layer and
 * each row below is one tier of the system. Built from a case study's
 * `exploded.parts` (grouped by `stage`, top stage first).
 */
const LayerStack = ({ parts = [], caption }) => {
    const reduced = usePrefersReducedMotion();
    const stages = [...new Set(parts.map((p) => p.stage))].sort((a, b) => a - b);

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
                            {row.map((part) => (
                                <div key={part.id} className={`rounded-md border border-border border-l-[3px] bg-card px-3 py-2.5 md:px-4 ${TONE[part.tone] || TONE.steel}`}>
                                    <p className="text-sm font-medium leading-tight md:text-[15px]">{part.label}</p>
                                    {part.note && <p className="mt-0.5 font-mono text-xs leading-snug text-muted">{part.note}</p>}
                                </div>
                            ))}
                        </motion.li>
                    );
                })}
            </ol>
            {caption && <figcaption className="mt-4 font-mono text-xs text-muted">{caption}. Request path runs top to bottom.</figcaption>}
        </figure>
    );
};

export default LayerStack;
