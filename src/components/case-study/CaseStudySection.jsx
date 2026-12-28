import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';

const CaseStudySection = ({ title, aside, children, className = '', id, min }) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <motion.section id={id} data-min={min} {...revealOnView(prefersReducedMotion)} className={`scroll-mt-40 pt-12 md:pt-16 lg:scroll-mt-28 ${className}`}>
            <div className="mb-7 flex flex-wrap items-end gap-x-6 gap-y-3 md:mb-8">
                <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.025em] md:text-5xl">{title}</h2>
                {aside && <p className="basis-full leading-snug text-muted md:ml-auto md:max-w-md md:basis-auto md:text-right">{aside}</p>}
            </div>
            {children}
        </motion.section>
    );
};

export default CaseStudySection;
