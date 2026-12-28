import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';
import Glasses from './Glasses';

/**
 * Inner-page header: a pair of glasses that hints at the page (or just looks
 * around), a large title, the lede beside it, and optional tabs underneath.
 */
const PageHeader = ({ lens, title, lede, children, className = '' }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <motion.header {...revealOnView(reduced)} className={`${children ? 'mb-8 md:mb-10' : 'mb-10 md:mb-14'} ${className}`}>
            <Glasses lens={lens} className="mb-7 h-20 w-auto md:h-24" />
            <div className="grid gap-5 md:grid-cols-[1.45fr_1fr] md:items-end md:gap-12">
                <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-6xl md:leading-none">{title}</h1>
                {lede && <p className="text-lg leading-relaxed text-muted md:pb-1">{lede}</p>}
            </div>
            {children && <div className="mt-8">{children}</div>}
        </motion.header>
    );
};

export default PageHeader;
