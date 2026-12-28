import { Suspense, useSyncExternalStore } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { isMorphing } from '../../lib/viewTransition';
import { lookStyle } from '../../data/looks';
import { lookStore } from '../../lib/stores';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    const { pathname } = useLocation();
    const reduced = usePrefersReducedMotion();
    // A case study is seen through tinted glasses, and so is a project pointed at
    // on the home page
    const looking = useSyncExternalStore(lookStore.subscribe, lookStore.get, lookStore.getServer);
    const look = lookStyle(pathname === '/' ? looking : pathname.match(/^\/work\/([^/]+)/)?.[1]);
    return (
        <div id="top" style={look} className={`${look ? 'ground' : ''} relative flex min-h-dvh flex-col overflow-x-clip bg-bg text-ink transition-colors duration-300`}>
            <Navbar />
            <main id="main" tabIndex={-1} className="relative z-10 mx-auto w-full max-w-[82rem] flex-grow px-4 pt-6 outline-none sm:px-6 md:px-10 md:pt-8">
                <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
                    <motion.div
                        key={pathname}
                        initial={reduced || isMorphing() ? false : { opacity: 0, y: 8 }}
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
