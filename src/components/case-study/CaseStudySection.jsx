import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';
import KeyCap from '../ui/KeyCap';

/** A numbered section of a case study. The number is also the key that jumps to it. */
const CaseStudySection = ({ index, title, aside, children, className = '', id, min }) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <motion.section id={id} data-min={min} {...revealOnView(prefersReducedMotion)} className={`scroll-mt-28 pt-12 md:pt-16 lg:scroll-mt-16 ${className}`}>
            <div className="mb-7 flex flex-wrap items-end gap-x-5 gap-y-3 md:mb-8">
                <div className="flex items-center gap-4">
                    {index && <KeyCap className="h-11 w-11 text-xl md:h-12 md:w-12">{index}</KeyCap>}
                    <h2 className="font-display text-5xl font-black leading-[0.92] md:text-6xl">{title}</h2>
                </div>
                {aside && <p className="basis-full leading-snug text-muted md:ml-auto md:max-w-md md:basis-auto md:text-right">{aside}</p>}
            </div>
            {children}
        </motion.section>
    );
};

export default CaseStudySection;
