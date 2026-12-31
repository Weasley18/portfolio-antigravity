import { useEffect, useRef } from 'react';

/** The one canvas the swarm lives on. The engine loads once the page is up. */
const SwarmCanvas = () => {
    const canvas = useRef(null);
    useEffect(() => {
        let stop = () => {};
        let gone = false;
        const begin = () =>
            import('../../lib/swarm/engine').then(({ startSwarm }) => {
                if (!gone) stop = startSwarm(canvas.current);
            });
        const idle = window.requestIdleCallback ? window.requestIdleCallback(begin, { timeout: 1200 }) : setTimeout(begin, 200);
        return () => {
            gone = true;
            (window.cancelIdleCallback ?? clearTimeout)(idle);
            stop();
        };
    }, []);
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-clip print:hidden">
            <canvas ref={canvas} className="absolute left-0 top-0" />
        </div>
    );
};

export default SwarmCanvas;
