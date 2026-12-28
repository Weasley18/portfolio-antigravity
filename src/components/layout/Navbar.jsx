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
    const [scrolled, setScrolled] = useState(false);

    // Close the mobile menu when the route changes (render-time state adjust)
    if (location.pathname !== menuPathname) {
        setMenuPathname(location.pathname);
        setMenuOpen(false);
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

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
            className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
                scrolled || menuOpen ? 'border-border bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg'
            }`}
        >
            <a
                href="#main"
                onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('main')?.focus();
                    document.getElementById('main')?.scrollIntoView();
                }}
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm"
            >
                Skip to content
            </a>
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:px-10" aria-label="Primary">
                <Link to="/" className="flex items-center gap-2.5" aria-label="Harsh Ringsia, home">
                    <Mark className="h-7 w-7" />
                    <span className="font-display text-[17px] font-semibold tracking-tight">Harsh Ringsia</span>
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
                                        className={`rounded-md px-3 py-2 text-[15px] transition-colors ${
                                            active ? 'text-ink' : 'text-muted hover:text-ink'
                                        }`}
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
                        className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink lg:hidden"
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
                        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg lg:hidden"
                    >
                        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
                            {MOBILE_LINKS.map((link) => {
                                const active = isActive(link.path);
                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            onClick={() => setMenuOpen(false)}
                                            aria-current={active ? 'page' : undefined}
                                            className={`flex items-center justify-between border-b border-border py-3.5 text-base ${
                                                active ? 'text-ink' : 'text-muted'
                                            }`}
                                        >
                                            {link.label}
                                            {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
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
