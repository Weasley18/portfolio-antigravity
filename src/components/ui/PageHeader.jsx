import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';
import KeyCap from './KeyCap';

/**
 * Inner-page header: the key this page lives on, a large title, the lede beside
 * it so the width is used, and optional tabs underneath.
 */
const PageHeader = ({ keycap, title, lede, children, className = '' }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <motion.header {...revealOnView(reduced)} className={`${children ? 'mb-6 md:mb-8' : 'mb-10 md:mb-12'} ${className}`}>
            {keycap && <KeyCap className={`mb-6 h-14 text-2xl ${keycap.length > 1 ? 'px-7' : 'w-14'}`}>{keycap}</KeyCap>}
            <div className="grid gap-5 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-12">
                <h1 className="font-display text-6xl font-black leading-[0.88] md:text-7xl lg:text-8xl">{title}</h1>
                {lede && <p className="text-lg leading-relaxed text-muted md:pb-1">{lede}</p>}
            </div>
            {children && <div className="mt-8">{children}</div>}
        </motion.header>
    );
};

export default PageHeader;
