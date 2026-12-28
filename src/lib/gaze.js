// One listener for every pair of eyes on the page. Each pair is moved directly,
// without a React render, because the pointer moves far more often than React
// needs to know.
const pairs = new Set();
const REACH = [62, 38]; // how far a pupil can travel, in the drawing's units
let point = null; // where to look, in window coordinates
let last = 0; // when the visitor last did something
let frame = 0;
let wander = 0;

function look(pair, at) {
    const box = pair.svg.getBoundingClientRect();
    if (!box.width || box.bottom < -80 || box.top > window.innerHeight + 80) return;
    const watched = pair.target?.()?.getBoundingClientRect();
    const x = watched ? watched.left + watched.width / 2 : at.x;
    const y = watched ? watched.top + watched.height / 2 : at.y;
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height / 2);
    const far = Math.hypot(dx, dy) || 1;
    // Close to the glasses the eyes move gently, further away they look as far as they can
    const reach = Math.min(1, far / Math.max(120, box.width * 0.45));
    pair.eyes.style.transform = `translate(${((dx / far) * reach * REACH[0]).toFixed(1)}px, ${((dy / far) * reach * REACH[1]).toFixed(1)}px)`;
}

function update() {
    frame = 0;
    const at = point ?? { x: window.innerWidth / 2, y: 0 };
    pairs.forEach((p) => (point || p.target?.()) && look(p, at));
}
export function refresh() {
    frame ||= requestAnimationFrame(update);
}

function see(x, y) {
    point = { x, y };
    last = performance.now();
    refresh();
}

const onPointer = (e) => see(e.clientX, e.clientY);
// People who move by keyboard get looked at too
const onFocus = (e) => {
    if (!e.target.matches?.(':focus-visible')) return;
    const box = e.target.getBoundingClientRect();
    see(box.left + Math.min(box.width / 2, 200), box.top + box.height / 2);
};

function start() {
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('scroll', refresh, { passive: true });
    document.addEventListener('focusin', onFocus);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Nobody around: look about a little
    wander = setInterval(() => {
        if (document.hidden || performance.now() - last < 4000) return;
        point = { x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight };
        refresh();
    }, 2400);
}

function stop() {
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', refresh);
    document.removeEventListener('focusin', onFocus);
    clearInterval(wander);
}

/** Adds a pair of eyes. `target` can return an element to watch instead of the pointer. */
export function addEyes(svg, eyes, target) {
    const pair = { svg, eyes, target };
    if (!pairs.size) start();
    pairs.add(pair);
    refresh();
    return () => {
        pairs.delete(pair);
        if (!pairs.size) stop();
    };
}
