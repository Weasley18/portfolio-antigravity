/** The site mark: the H key. Same geometry as public/favicon.svg. */
const Mark = ({ className = '' }) => (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
        <rect y="8" width="64" height="56" rx="13" fill="#b83f22" />
        <rect width="64" height="56" rx="13" fill="#ff7452" />
        <path d="M20 14 V42 M44 14 V42 M20 28 H44" stroke="#17191d" strokeWidth="9" strokeLinecap="square" fill="none" />
    </svg>
);

export default Mark;
