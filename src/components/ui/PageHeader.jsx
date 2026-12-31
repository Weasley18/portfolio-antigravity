import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { revealOnView } from '../../lib/motion';
import Swarm from './Swarm';

/** Inner-page header: the title and lede, with the swarm beside them. */
const PageHeader = ({ shape, title, lede, children, className = '' }) => {
    const reduced = usePrefersReducedMotion();
    return (
        <motion.header {...revealOnView(reduced)} className={`${children ? 'mb-8 md:mb-10' : 'mb-12 md:mb-16'} ${className}`}>
            <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1.25fr_1fr]">
                <div className="lg:py-10">
                    <h1 className="title-page">{title}</h1>
                    {lede && <p className="mt-5 max-w-[36em] text-lg leading-relaxed text-muted">{lede}</p>}
                </div>
                {shape && <Swarm shape={shape} className="order-first h-44 sm:h-56 lg:order-none lg:h-72" />}
            </div>
            {children && <div className="mt-8">{children}</div>}
        </motion.header>
    );
};

export default PageHeader;
