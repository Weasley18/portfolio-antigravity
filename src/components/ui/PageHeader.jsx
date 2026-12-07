import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';

/**
 * Inner-page header: eyebrow and title on the left, the lede on the right so
 * the width is used, and optional tabs underneath.
 */
const PageHeader = ({ eyebrow, title, lede, children, className = '' }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <motion.header {...revealOnView(reduced)} className={`${children ? 'mb-6 md:mb-8' : 'mb-10 md:mb-12'} ${className}`}>
            <div className="grid gap-4 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-12">
                <div>
                    <p className="mb-3 font-mono text-sm text-muted">{eyebrow}</p>
                    <h1 className="font-display text-4xl font-semibold tracking-tight md:text-[2.75rem] md:leading-[1.1]">{title}</h1>
                </div>
                {lede && <p className="text-lg leading-relaxed text-muted md:pb-1">{lede}</p>}
            </div>
            {children && <div className="mt-8">{children}</div>}
        </motion.header>
    );
};

export default PageHeader;
