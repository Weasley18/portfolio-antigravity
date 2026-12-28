import { motion } from "framer-motion";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import { revealOnView } from "../../lib/motion";

/**
 * Experience ledger: date and company in a narrow left column, the role and
 * what was shipped on the right, a hairline between entries.
 */
const Timeline = ({ items, topRule = true }) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <ol className={topRule ? "border-t border-border" : undefined}>
            {items.map((item, index) => (
                <motion.li
                    key={item.company}
                    id={item.id}
                    {...revealOnView(prefersReducedMotion, { delay: index * 0.04 })}
                    className="grid scroll-mt-24 gap-3 border-b border-border py-6 md:grid-cols-[13rem_1fr] md:gap-10 md:py-7"
                >
                    <div>
                        <p className="font-mono text-sm text-muted tnum">{item.duration}</p>
                        <p className="mt-1 text-sm text-muted">{item.location}</p>
                    </div>
                    <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight">{item.role}</h3>
                        <p className="mb-4 text-muted">{item.company}</p>
                        <ul className="space-y-2.5 leading-relaxed">
                            {item.description.map((line, i) => (
                                <li key={i} className="flex gap-3">
                                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                                    <span>{line}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.li>
            ))}
        </ol>
    );
};

export default Timeline;
