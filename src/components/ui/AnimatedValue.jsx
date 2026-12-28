import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import useHydrated from '../../lib/useHydrated';

const NUM = /\d[\d,]*(?:\.\d+)?/g;

/**
 * Renders a value like "21/24", "-33%" or "11,223". The real value is in the
 * HTML from the start. On in-app navigation, where the page is already
 * interactive, the numbers also roll up the first time they scroll into view.
 */
const AnimatedValue = ({ value, duration = 1100, className = '' }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    const reduced = usePrefersReducedMotion();
    const hydrated = useHydrated();
    const [t, setT] = useState(hydrated && !reduced ? 0 : 1);
    const [animate] = useState(hydrated && !reduced);

    useEffect(() => {
        if (!inView || !animate) return undefined;
        let raf = 0;
        const start = performance.now();
        const tick = (now) => {
            const k = Math.min(1, (now - start) / duration);
            setT(1 - Math.pow(1 - k, 3));
            if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, animate, duration]);

    if (t === 1) {
        return (
            <span ref={ref} className={`tabular-nums ${className}`}>
                {value}
            </span>
        );
    }

    const text = String(value).replace(NUM, (m) => {
        const n = parseFloat(m.replace(/,/g, ''));
        const decimals = (m.split('.')[1] || '').length;
        const v = n * t;
        const s = decimals ? v.toFixed(decimals) : String(Math.round(v));
        return m.includes(',') ? Number(s).toLocaleString('en-US') : s;
    });

    return (
        <span ref={ref} className={`tabular-nums ${className}`}>
            <span className="sr-only">{value}</span>
            <span aria-hidden="true">{text}</span>
        </span>
    );
};

export default AnimatedValue;
