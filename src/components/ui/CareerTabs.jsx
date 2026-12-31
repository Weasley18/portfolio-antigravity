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
        <nav aria-label="Career pages" className={`flex max-w-full gap-1.5 sm:gap-2 ${className}`}>
            {CAREER_PAGES.map((p) => {
                const on = pathname.startsWith(p.to);
                return (
                    <Link
                        key={p.to}
                        to={p.to}
                        aria-current={on ? 'page' : undefined}
                        className={`press ${on ? 'press-solid' : ''} inline-flex h-11 flex-auto items-center justify-center px-1 text-[clamp(0.75rem,3.75vw,1rem)] font-semibold sm:flex-none sm:px-4`}
                    >
                        {p.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default CareerTabs;
