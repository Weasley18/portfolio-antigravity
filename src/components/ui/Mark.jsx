/**
 * The site mark: a prompt chevron and a cursor bar on a dark tile.
 * Same geometry as public/favicon.svg.
 */
const Mark = ({ className = '' }) => (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="12" fill="#141b23" />
        <path d="M17 20 L31 32 L17 44" fill="none" stroke="#df7c8e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="34" y="40" width="15" height="6" rx="3" fill="#8ab8e6" />
    </svg>
);

export default Mark;
