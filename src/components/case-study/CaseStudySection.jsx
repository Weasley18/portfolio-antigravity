import { motion } from "framer-motion";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";
import { revealOnView } from "../../lib/motion";

/**
 * A numbered section of a case study page, e.g. "02 How it works".
 */
const CaseStudySection = ({ index, title, aside, children, className = "", id, min }) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <motion.section id={id} data-min={min} {...revealOnView(prefersReducedMotion)} className={`scroll-mt-40 lg:scroll-mt-28 border-t border-border py-10 md:py-12 ${className}`}>
            <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                {index && <span className="font-mono text-sm text-accent tnum">{index}</span>}
                <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
                {aside && <p className="basis-full text-sm leading-relaxed text-muted md:ml-auto md:max-w-md md:basis-auto md:text-right">{aside}</p>}
            </div>
            {children}
        </motion.section>
    );
};

export default CaseStudySection;
