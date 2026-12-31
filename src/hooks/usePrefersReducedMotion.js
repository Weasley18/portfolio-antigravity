import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange) => {
    const mq = window.matchMedia(QUERY);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
};

/**
 * Whether to skip movement. The server snapshot is `true`, so prerendered
 * pages arrive fully visible instead of waiting for JavaScript to fade them
 * in. Entrance animations then play on in-app navigation only.
 */
const usePrefersReducedMotion = () =>
    useSyncExternalStore(
        subscribe,
        () => window.matchMedia(QUERY).matches,
        () => true,
    );

export default usePrefersReducedMotion;
