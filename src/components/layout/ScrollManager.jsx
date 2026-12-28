import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const positions = new Map();

// The target may sit inside content that is still loading, so look a few times
const scrollToHash = (hash, tries = 12) => {
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) el.scrollIntoView({ block: 'start' });
    else if (tries > 0) requestAnimationFrame(() => scrollToHash(hash, tries - 1));
};

/**
 * What a browser does for real page loads: a new page starts at the top (or at
 * its #anchor), Back returns to where you were, and focus moves to the new
 * page's heading so keyboard and screen-reader users land in the right place.
 */
const ScrollManager = () => {
    const { pathname, hash, key } = useLocation();
    const type = useNavigationType();
    const first = useRef(true);
    const lastPath = useRef(pathname);

    // One listener that asks which page is showing. A listener per page could
    // record the new page's jump to the top as the old page's position.
    const current = useRef(key);
    useEffect(() => {
        window.history.scrollRestoration = 'manual';
        const save = () => positions.set(current.current, window.scrollY);
        window.addEventListener('scroll', save, { passive: true });
        return () => window.removeEventListener('scroll', save);
    }, []);

    useLayoutEffect(() => {
        current.current = key;
        const newPage = lastPath.current !== pathname;
        lastPath.current = pathname;
        if (first.current) {
            first.current = false;
            if (hash) scrollToHash(hash);
            return;
        }
        if (type === 'POP' && positions.has(key)) window.scrollTo(0, positions.get(key));
        else if (hash) scrollToHash(hash);
        else if (newPage) window.scrollTo(0, 0);
        if (!newPage) return;
        const h1 = document.querySelector('main h1');
        if (h1) {
            h1.setAttribute('tabindex', '-1');
            h1.focus({ preventScroll: true });
        }
    }, [pathname, hash, key, type]);

    return null;
};

export default ScrollManager;
