import { Suspense, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { changePage } from '../../lib/swarm/places';
import Navbar from './Navbar';
import Footer from './Footer';
import SwarmCanvas from './SwarmCanvas';

// React warns about layout effects while prerendering, where they do nothing
const useBrowserLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

const Layout = () => {
    const { pathname } = useLocation();
    const reduced = usePrefersReducedMotion();
    // The dots fly from one page to the next, so they need to know when it changes
    const shown = useRef(pathname);
    useBrowserLayoutEffect(() => {
        if (shown.current !== pathname) changePage();
        shown.current = pathname;
    }, [pathname]);
    return (
        <div id="top" className="relative flex min-h-dvh flex-col overflow-x-clip bg-bg text-ink transition-colors duration-300">
            <SwarmCanvas />
            <Navbar />
            <main id="main" tabIndex={-1} className="relative z-10 mx-auto w-full max-w-[82rem] flex-grow px-4 pt-6 outline-none sm:px-6 md:px-10 md:pt-8">
                <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
                    <motion.div
                        key={pathname}
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    >
                        <Outlet />
                    </motion.div>
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
