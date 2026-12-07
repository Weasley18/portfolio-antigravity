import { Link, useLocation } from 'react-router-dom';

const CAREER_PAGES = [
    { to: '/experience', label: 'Experience' },
    { to: '/achievements', label: 'Achievements' },
    { to: '/extracurricular', label: 'Extracurricular' },
];

/** Underlined tab row shared by the three career pages. */
const CareerTabs = ({ className = '' }) => {
    const { pathname } = useLocation();
    return (
        <nav aria-label="Career pages" className={`-mx-1 flex max-w-full gap-1 overflow-x-auto border-b border-border ${className}`}>
            {CAREER_PAGES.map((p) => {
                const on = pathname.startsWith(p.to);
                return (
                    <Link
                        key={p.to}
                        to={p.to}
                        aria-current={on ? 'page' : undefined}
                        className={`relative -mb-px shrink-0 border-b-2 px-3 py-2.5 text-[15px] transition-colors ${
                            on ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
                        }`}
                    >
                        {p.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default CareerTabs;
