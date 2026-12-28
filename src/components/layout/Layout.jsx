import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { isMorphing } from '../../lib/viewTransition';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    const { pathname } = useLocation();
    const reduced = usePrefersReducedMotion();
    return (
        <div id="top" className="relative flex min-h-dvh flex-col">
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
