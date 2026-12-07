import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    const { pathname } = useLocation();
    const reduced = usePrefersReducedMotion();
    return (
        <div id="top" className="relative flex min-h-dvh flex-col">
            <Navbar />
            <main id="main" className="relative z-10 mx-auto w-full max-w-6xl flex-grow px-4 pt-20 sm:px-6 md:px-10 md:pt-24">
                <motion.div
                    key={pathname}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                    <Outlet />
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
