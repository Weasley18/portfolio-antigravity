import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/motion';

// Every figure here is from the résumé / projects.js. Nothing is invented.
const ROWS = [
    { project: 'hirelens', slug: 'hirelens', check: 'eval suite', result: '21/24 cases', status: 'pass' },
    { project: 'hirelens', slug: 'hirelens', check: 'CI tests', result: '117 passing', status: 'pass' },
    { project: 'secpipe', slug: 'secpipe', check: 'OWASP flaws', result: '13/14 caught', status: 'pass' },
    { project: 'secpipe', slug: 'secpipe', check: 'raw findings', result: '11,223 → 7,516', status: 'pass' },
    { project: 'secpipe', slug: 'secpipe', check: 'vulnerable PR', result: '< 2 min', status: 'block' },
    { project: 'docket', slug: 'the-docket', check: 'pytest + WS e2e', result: '30 cases', status: 'pass' },
];

const STATUS = {
    pass: { label: 'pass', className: 'text-[#3fbf86]' },
    block: { label: 'blocked', className: 'text-[#df7c8e]' },
};

/**
 * The home hero's one visual: a results log of real project numbers, styled
 * like CI output. Always dark, in both themes, like a terminal. Each row links
 * to its case study.
 */
const RunLog = () => {
    const reduced = usePrefersReducedMotion();

    return (
        <div className="overflow-hidden rounded-lg border border-[#252a2f] bg-[#0a0e11] text-[#e9f3fe] shadow-paper">
            <div className="flex items-center justify-between border-b border-[#252a2f] px-4 py-3 font-mono text-xs text-[#9aa7b4]">
                <span>results.log</span>
                <span className="tnum">{ROWS.length} checks · 0 failing</span>
            </div>
            <ol className="py-2 font-mono text-[13px] leading-relaxed">
                {ROWS.map((row, i) => (
                    <motion.li
                        key={`${row.project}-${row.check}`}
                        initial={reduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={reduced ? undefined : { duration: 0.25, ease: EASE_OUT, delay: 0.55 + i * 0.12 }}
                    >
                        <Link
                            to={`/work/${row.slug}`}
                            className="grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-x-3 px-4 py-1.5 transition-colors hover:bg-white/[0.04] sm:grid-cols-[5.5rem_8.5rem_1fr_auto]"
                        >
                            <span className="text-[#8ab8e6]">{row.project}</span>
                            <span className="hidden text-[#9aa7b4] sm:block">{row.check}</span>
                            <span className="min-w-0 break-words tnum">
                                <span className="text-[#9aa7b4] sm:hidden">{row.check}: </span>
                                {row.result}
                            </span>
                            <span className={STATUS[row.status].className}>{STATUS[row.status].label}</span>
                        </Link>
                    </motion.li>
                ))}
            </ol>
            <p className="border-t border-[#252a2f] px-4 py-3 font-mono text-xs text-[#9aa7b4]">
                <span className="text-[#df7c8e]">$</span> open /work <span className="blinking-cursor text-[#e9f3fe]">▍</span>
            </p>
        </div>
    );
};

export default RunLog;
