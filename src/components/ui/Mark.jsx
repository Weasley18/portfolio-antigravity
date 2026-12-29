/** The site mark: an H made of the same squares as everything else. public/favicon.svg matches it. */
const Mark = ({ className = '' }) => (
    <svg viewBox="0 0 30 30" aria-hidden="true" className={className}>
        <path d="M0 0h6v6H0zM0 8h6v6H0zM0 16h6v6H0zM0 24h6v6H0zM24 0h6v6h-6zM24 8h6v6h-6zM24 16h6v6h-6zM24 24h6v6h-6zM8 12h6v6H8z" fill="currentColor" />
        <path d="M16 12h6v6h-6z" fill="var(--dot-mark)" />
    </svg>
);

export default Mark;
