import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';

const CaseStudySection = ({ title, aside, children, className = '', id, min }) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <motion.section id={id} data-min={min} {...revealOnView(prefersReducedMotion)} className={`scroll-mt-24 pt-12 md:pt-16 ${className}`}>
            <div className="mb-7 md:mb-8">
                <h2 className="title-section">{title}</h2>
                {aside && <p className="mt-3 max-w-[44em] leading-relaxed text-muted">{aside}</p>}
            </div>
            {children}
        </motion.section>
    );
};

export default CaseStudySection;
