import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import PaletteButton from '../palette/PaletteButton';
import ResumeButton from '../ui/ResumeButton';
import Mark from '../ui/Mark';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

const LINKS = [
    { path: '/work', label: 'Work' },
    { path: '/experience', label: 'Experience', also: ['/achievements', '/extracurricular'] },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/fit', label: 'Fit check' },
];

// The phone menu has room to list the career pages separately
const MOBILE_LINKS = [
    { path: '/', label: 'Home' },
    { path: '/work', label: 'Work' },
    { path: '/fit', label: 'Do I fit your role?' },
    { path: '/trial', label: 'Harsh on trial' },
    { path: '/experience', label: 'Experience' },
    { path: '/achievements', label: 'Achievements' },
    { path: '/extracurricular', label: 'Extracurricular' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
    const location = useLocation();
    const reduced = usePrefersReducedMotion();
    const [menuOpen, setMenuOpen] = useState(false);
    const [menuPathname, setMenuPathname] = useState(location.pathname);

    // Close the mobile menu when the route changes (render-time state adjust)
    if (location.pathname !== menuPathname) {
        setMenuPathname(location.pathname);
        setMenuOpen(false);
    }

    useEffect(() => {
        if (!menuOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setMenuOpen(false);
        };
        document.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const isActive = (path, also = []) =>
        path === '/' ? location.pathname === '/' : [path, ...also].some((p) => location.pathname.startsWith(p));

    return (
        <header
            className="site-nav sticky top-0 z-40 bg-bg transition-colors duration-300"
        >
            <a
                href="#main"
                onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('main')?.focus();
                    document.getElementById('main')?.scrollIntoView();
                }}
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3 focus:font-bold"
            >
                Skip to content
            </a>
            <nav className="mx-auto flex h-16 max-w-[82rem] items-center justify-between px-4 sm:px-6 md:px-10" aria-label="Primary">
                <Link to="/" className="flex items-center gap-3" aria-label="Harsh Ringsia, home">
                    <Mark className="h-6 w-auto" />
                    <span className="text-lg font-extrabold tracking-[-0.015em]">Harsh Ringsia</span>
                </Link>

                <div className="flex items-center gap-1 md:gap-2">
                    <ul className="mr-2 hidden items-center gap-0.5 lg:flex xl:gap-1">
                        {LINKS.map((link) => {
                            const active = isActive(link.path, link.also);
                            return (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        aria-current={active ? 'page' : undefined}
                                        className={`rounded-lg px-3 py-2 font-bold decoration-[3px] underline-offset-[7px] hover:underline ${active ? 'underline' : ''}`}
                                    >
                                        {link.label}
                                        {active && <span className="sr-only"> (current)</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <ResumeButton variant="outline" size="sm" className="hidden lg:inline-flex" />
                    <PaletteButton />
                    <ThemeToggle />
                    <button
                        type="button"
                        className="grid h-10 w-10 place-items-center rounded-lg hover:bg-surface lg:hidden"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={reduced ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-bg pb-6 lg:hidden"
                    >
                        <ul className="mx-auto flex max-w-[82rem] flex-col px-4 sm:px-6">
                            {MOBILE_LINKS.map((link) => {
                                const active = isActive(link.path);
                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            onClick={() => setMenuOpen(false)}
                                            aria-current={active ? 'page' : undefined}
                                            className={`flex items-center justify-between border-b border-border py-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] ${active ? 'text-accent' : ''}`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="pt-4 pb-2">
                                <ResumeButton variant="solid" className="w-full justify-center" />
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
