import { useSyncExternalStore } from 'react';

const never = () => () => {};

/**
 * False on the server and during the first client render, true afterwards.
 * Anything that depends on the browser (the URL query, stored choices, the
 * clock) waits for it, so the first client render always matches the
 * prerendered HTML.
 */
export default function useHydrated() {
    return useSyncExternalStore(
        never,
        () => true,
        () => false,
    );
}
