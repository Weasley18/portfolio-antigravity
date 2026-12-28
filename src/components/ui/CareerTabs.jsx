import { Link, useLocation } from 'react-router-dom';

const CAREER_PAGES = [
    { to: '/experience', label: 'Experience' },
    { to: '/achievements', label: 'Achievements' },
    { to: '/extracurricular', label: 'Extracurricular' },
];

/** The row of keys shared by the three career pages. */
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
                        className={`cap ${on ? 'cap-solid down' : ''} inline-flex h-10 shrink-0 items-center px-4 font-bold`}
                    >
                        {p.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default CareerTabs;
