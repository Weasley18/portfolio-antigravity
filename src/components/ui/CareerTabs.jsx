import { Link, useLocation } from 'react-router-dom';

const CAREER_PAGES = [
    { to: '/experience', label: 'Experience' },
    { to: '/achievements', label: 'Achievements' },
    { to: '/extracurricular', label: 'Extracurricular' },
];

/** The tabs shared by the three career pages. */
const CareerTabs = ({ className = '' }) => {
    const { pathname } = useLocation();
    return (
        <nav aria-label="Career pages" className={`-m-1 flex max-w-full gap-2 overflow-x-auto p-1 ${className}`}>
            {CAREER_PAGES.map((p) => {
                const on = pathname.startsWith(p.to);
                return (
                    <Link
                        key={p.to}
                        to={p.to}
                        aria-current={on ? 'page' : undefined}
                        className={`press ${on ? 'press-solid' : ''} inline-flex h-11 shrink-0 items-center px-4 font-semibold`}
                    >
                        {p.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default CareerTabs;
