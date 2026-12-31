import { onPlaces, places } from './places';
import { random, sample, waveAt } from './sample';

// The swarm. One canvas over the page and thousands of dots, which are always
// making some shape at some place. They are pulled towards it by springs, pushed
// by the pointer, and turn pink when they move fast. The loop stops as soon as
// nothing moves.
//
// Positions are kept in page coordinates, and the canvas scrolls with the page.
// That way an idle swarm costs nothing while somebody reads.

const STEP = 1000 / 60;
const DOT = 1.8; // the smallest dot, in pixels
const LIVELY = 6000; // how long a shape may keep moving by itself, in ms
const FIT = 0.92; // leaves room to tilt. The still picture has the same margin.
const NAV = 64; // height of the bar at the top

export function startSwarm(canvas) {
    const g = canvas.getContext('2d');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const N = coarse || window.innerWidth < 700 ? 7000 : 13000;
    const list = () => new Float32Array(N);
    const [X, Y, Z, U, V, W, pace] = [list(), list(), list(), list(), list(), list(), list()];
    for (let i = 0; i < N; i++) pace[i] = 0.045 * (0.75 + random() * 0.5);

    let frame = 0;
    let before = 0;
    let owed = 0;
    let vw = 0;
    let vh = 0;
    let scale = 1;
    let pad = 0;
    let origin = null; // page position of the top of the canvas
    let colours = {};
    let at = null; // the place the dots are at
    let goal = null; // the sample they are making
    let goalKey = '';
    let shown = false; // have they appeared yet
    let centre = { x: 0, y: 0, k: 1, kz: 1, w: 0 };
    let scrolled = window.scrollY;
    let pageChanged = false;
    let pinned = false;
    let count = N;
    let size = 3;
    let pointer = null; // { x, y, vx, vy, t, mouse } in window coordinates
    let held = 0;
    let shove = 0;
    let yaw = 0;
    let pitch = 0;
    let busyUntil = 0;
    let touched = performance.now(); // when the visitor last did something

    const wake = (ms = 300) => {
        busyUntil = Math.max(busyUntil, performance.now() + ms);
        frame ||= requestAnimationFrame(tick);
    };

    function dress() {
        const css = getComputedStyle(document.documentElement);
        colours = Object.fromEntries(['front', 'back', 'mid', 'fast', 'mark'].map((k) => [k, css.getPropertyValue(`--dot-${k}`).trim()]));
        wake();
    }

    function measure() {
        vw = document.documentElement.clientWidth;
        vh = window.innerHeight;
        pad = Math.round(vh * 0.3);
        scale = Math.min(2, window.devicePixelRatio || 1);
        const [w, h] = [Math.round(vw * scale), Math.round((vh + 2 * pad) * scale)];
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            canvas.style.width = `${vw}px`;
            canvas.style.height = `${vh + 2 * pad}px`;
        }
        origin = null;
        wake();
    }

    /** The place that wants the dots, or else the one in the middle of the window. */
    function choose() {
        let best = null;
        let top = -Infinity;
        places.forEach((p) => {
            if (!p.shape) return;
            const r = p.el.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const seen = (Math.min(r.bottom, vh) - Math.max(r.top, NAV)) / Math.min(r.height, vh - NAV);
            if (seen < (p === at ? 0.25 : 0.5) || (!p.auto && !p.want)) return;
            const score = p.want ? 10 + p.want : 1 - Math.abs((r.top + r.bottom) / 2 - vh * 0.5) / vh + (p === at ? 0.12 : 0);
            if (score > top) [best, top] = [p, score];
        });
        return best ?? (places.has(at) ? at : null);
    }

    function become(result) {
        goal = result;
        if (!shown || calm.matches) settle();
        else {
            const far = vh * 0.9;
            const sy = window.scrollY;
            for (let i = 0; i < N; i++) {
                // Dots a long way off join from just outside the window
                if (Y[i] < sy - far) Y[i] = sy - 40 - random() * 200;
                else if (Y[i] > sy + vh + far) Y[i] = sy + vh + 40 + random() * 200;
                U[i] += (random() - 0.5) * 30;
                V[i] += (random() - 0.5) * 30;
            }
        }
        wake(2500);
    }

    function settle() {
        for (let i = 0; i < N; i++) {
            X[i] = centre.x + goal.x[i] * centre.k;
            Y[i] = centre.y + goal.y[i] * centre.k;
            Z[i] = goal.z[i] * centre.kz;
            U[i] = V[i] = W[i] = 0;
        }
        shown = true;
    }

    function aim() {
        const next = choose();
        if (next !== at) {
            if (at) delete at.el.dataset.live;
            at = next;
            pinned = false;
            goalKey = '';
        }
        if (!at) return;
        const dark = document.documentElement.dataset.theme === 'dark';
        const key = at.shape.key + (at.shape.image ? dark : '');
        if (key === goalKey) return;
        goalKey = key;
        const [place, shape] = [at, at.shape];
        const arrive = (result) => {
            if (at !== place || goalKey !== key) return;
            place.live = shape.live;
            place.flat = shape.flat;
            goal = result;
            locate();
            place.el.dataset.live = '';
            become(result);
        };
        const result = sample(shape, N, dark);
        if (result.then) result.then(arrive, () => {});
        else arrive(result);
    }

    function locate() {
        if (!at || !goal) return;
        const r = at.el.getBoundingClientRect();
        if (!r.width) return;
        const k = Math.min((r.width * FIT) / goal.w, (r.height * FIT) / goal.h);
        // A word is hard to read through its own back when the letters are small
        const kz = goal.w > goal.h * 2.6 && r.width < 520 ? k * 0.4 : k;
        centre = { x: r.left + r.width / 2, y: r.top + r.height / 2 + window.scrollY, k, kz, w: r.width };
    }

    const shift = (by) => {
        for (let i = 0; i < N; i++) Y[i] += by;
    };

    function step(now) {
        const { x: cx, y: cy, k, kz } = centre;
        const push = pointer && !calm.matches && now - pointer.t < 1200;
        const mx = pointer ? pointer.x : 0;
        const my = pointer ? pointer.y + window.scrollY : 0;
        const pull = held && pointer && !calm.matches ? Math.min(1, (now - held) / 500) : 0;
        const R = Math.max(26, Math.min(112, centre.w * 0.16));
        const wave = at?.live === 'wave' && !calm.matches && now - touched < LIVELY;
        const kick = shove;
        shove = 0;
        let energy = 0;
        for (let i = 0; i < N; i++) {
            if (pull) {
                const dx = mx - X[i];
                const dy = my - Y[i];
                const d = Math.sqrt(dx * dx + dy * dy) + 8;
                const f = pull * pace[i] * 22;
                U[i] += ((dx / d) * 6 - (dy / d) * 4) * f;
                V[i] += ((dy / d) * 6 + (dx / d) * 4) * f;
                W[i] -= Z[i] * 0.03;
            } else {
                const gy = wave ? goal.y[i] * waveAt(goal.x[i], goal.w, now) : goal.y[i];
                U[i] += (cx + goal.x[i] * k - X[i]) * pace[i];
                V[i] += (cy + gy * k - Y[i]) * pace[i];
                W[i] += (goal.z[i] * kz - Z[i]) * pace[i];
            }
            if (kick) {
                const a = random() * 6.283;
                const f = (16 + random() * 74) * kick;
                U[i] += Math.cos(a) * f;
                V[i] += Math.sin(a) * f;
                W[i] += (random() - 0.5) * 60 * kick;
            }
            if (push && !pull) {
                const dx = X[i] - mx;
                const dy = Y[i] - my;
                const q = dx * dx + dy * dy;
                if (q < R * R) {
                    const d = Math.sqrt(q) + 0.1;
                    const f = 1 - d / R;
                    U[i] += (dx / d) * f * R * 0.1 + pointer.vx * f * 0.18;
                    V[i] += (dy / d) * f * R * 0.1 + pointer.vy * f * 0.18;
                }
            }
            U[i] *= 0.84;
            V[i] *= 0.84;
            W[i] *= 0.84;
            X[i] += U[i];
            Y[i] += V[i];
            Z[i] += W[i];
            energy += U[i] * U[i] + V[i] * V[i];
        }
        if (pointer) {
            pointer.vx *= 0.8;
            pointer.vy *= 0.8;
        }
        return energy / N;
    }

    // Few enough dots that a small picture still looks like dots
    function crowd() {
        const ink = goal.ink * centre.k * centre.k;
        const wanted = Math.min(N, Math.max(700, ink / (DOT / 1.15) ** 2));
        const wide = Math.min(4.4, Math.max(DOT, 1.15 * Math.sqrt(ink / wanted)));
        const ease = calm.matches ? 1 : 0.12;
        count += (wanted - count) * ease;
        size += (wide - size) * ease;
        return Math.abs(wanted - count) > 20;
    }

    const layers = ['back', 'front', 'mid', 'fast', 'mark'].map((name) => ({ name, xy: new Float32Array(N * 2), n: 0 }));

    function draw() {
        const scroll = window.scrollY;
        if (pinned) {
            origin = scroll - pad;
            canvas.style.position = 'fixed';
            canvas.style.top = `${-pad}px`;
        } else {
            if (origin === null || canvas.style.position === 'fixed' || Math.abs(scroll - pad - origin) > pad * 0.6) origin = scroll - pad;
            canvas.style.position = 'absolute';
            canvas.style.top = `${origin}px`;
        }
        g.setTransform(scale, 0, 0, scale, 0, 0);
        g.clearRect(0, 0, vw, vh + 2 * pad);
        if (!shown || !goal) return;

        const cs = Math.cos(yaw);
        const sn = Math.sin(yaw);
        const cp = Math.cos(pitch);
        const sp = Math.sin(pitch);
        const lens = 1.15 * Math.max(goal.w, goal.h) * centre.k;
        const behind = lens * 0.006;
        const tone = goal.tone;
        const n = Math.round(count);
        layers.forEach((l) => (l.n = 0));
        const [back, front, mid, fast, mark] = layers;
        for (let i = 0; i < n; i++) {
            const dx = X[i] - centre.x;
            const dy = Y[i] - centre.y;
            const x = dx * cs + Z[i] * sn;
            const z0 = Z[i] * cs - dx * sn;
            const y = dy * cp - z0 * sp;
            const z = z0 * cp + dy * sp;
            const q = lens / Math.max(lens * 0.3, lens + z);
            const speed = U[i] * U[i] + V[i] * V[i];
            const layer = speed > 110 ? fast : speed > 18 ? mid : tone[i] === 1 ? mark : tone[i] === 2 || (z > behind && !at?.flat) ? back : front;
            layer.xy[layer.n++] = centre.x + x * q;
            layer.xy[layer.n++] = centre.y + y * q - origin;
        }
        layers.forEach((l) => {
            g.fillStyle = colours[l.name];
            const s = l.name === 'back' ? size * 0.86 : size;
            for (let i = 0; i < l.n; i += 2) g.fillRect(l.xy[i] - s / 2, l.xy[i + 1] - s / 2, s, s);
        });
    }

    function turn(now) {
        let ty = 0;
        let tp = 0;
        if (!calm.matches && pointer?.mouse) {
            ty = ((pointer.x - centre.x) / vw) * 1.1;
            tp = ((pointer.y + window.scrollY - centre.y) / vh) * 0.4;
        } else if (!calm.matches && coarse) ty = ((centre.y - window.scrollY) / vh - 0.3) * -0.8;
        if (at?.flat) ty = tp = 0;
        ty = Math.max(-0.6, Math.min(0.6, ty));
        tp = Math.max(-0.25, Math.min(0.25, tp));
        const spin = at?.live === 'spin' && !calm.matches && now - touched < LIVELY;
        if (spin) {
            yaw += 0.014;
            pitch += (0.3 - pitch) * 0.06;
            return true;
        }
        if (at?.live === 'spin') return false;
        // The short way round after a spin
        yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        yaw += (ty - yaw) * 0.07;
        pitch += (tp - pitch) * 0.07;
        return Math.abs(ty - yaw) > 0.004 || Math.abs(tp - pitch) > 0.004;
    }

    function tick(now) {
        frame = 0;
        owed = Math.min(STEP * 3, owed + Math.min(100, now - before));
        before = now;
        const steps = Math.floor(owed / STEP + 0.02);
        if (!steps) return wake(0);
        owed = Math.max(0, owed - steps * STEP);

        const scroll = window.scrollY;
        const moved = scroll - scrolled;
        if (pageChanged) {
            shift(moved);
            centre.y += moved;
            pageChanged = false;
        }
        const [was, y0] = [at, centre.y];
        aim();
        locate();
        if (at === was && moved) {
            // An element that stays put in the window while the page scrolls
            // takes the dots along with it
            const by = centre.y - y0;
            const stuck = Math.abs(by) > 0.5 && Math.abs(by - moved) < 1.5;
            if (stuck) shift(by);
            pinned = stuck;
        }
        scrolled = scroll;

        let going = false;
        if (goal && shown) {
            let energy = 0;
            if (calm.matches) settle();
            else for (let i = 0; i < steps; i++) energy = step(now);
            going = turn(now) | crowd() | (energy > 0.02) | (at?.live === 'wave' && now - touched < LIVELY) | (held > 0);
        }
        draw();
        if (!calm.matches && (going || now < busyUntil)) frame ||= requestAnimationFrame(tick);
        return undefined;
    }

    /* ---- What the visitor does ---- */

    const see = (e) => {
        const p = pointer;
        const mouse = e.pointerType !== 'touch';
        pointer = { x: e.clientX, y: e.clientY, vx: p ? e.clientX - p.x : 0, vy: p ? e.clientY - p.y : 0, t: performance.now(), mouse };
        touched = pointer.t;
        wake(700);
    };
    const press = (e) => {
        if (e.button || !e.target.closest?.('[data-live]') || e.target.closest('a, button')) return;
        see(e);
        held = performance.now();
        wake(400);
    };
    const letGo = () => {
        if (!held) return;
        shove = Math.min(1, (performance.now() - held) / 900);
        held = 0;
        touched = performance.now();
        wake(2500);
    };
    const leave = () => {
        pointer = null;
        letGo();
        wake(700);
    };
    const onScroll = () => {
        touched = performance.now();
        wake(160);
    };
    const onVisible = () => !document.hidden && wake();

    const theme = new MutationObserver(dress);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const layout = new ResizeObserver(() => wake());
    layout.observe(document.body);
    const stopListening = onPlaces((what) => {
        if (what.page) pageChanged = true;
        if (what.burst && !calm.matches) shove = what.burst;
        touched = performance.now();
        wake(what.burst ? 2500 : 300);
    });
    const events = [
        [window, 'pointermove', see],
        [window, 'pointerdown', press],
        [window, 'pointerup', letGo],
        [window, 'pointercancel', letGo],
        [document.documentElement, 'pointerleave', leave],
        [window, 'scroll', onScroll],
        [window, 'resize', measure],
        [document, 'visibilitychange', onVisible],
        [calm, 'change', () => wake()],
    ];
    events.forEach(([on, name, fn]) => on.addEventListener(name, fn, { passive: true }));

    dress();
    measure();

    return () => {
        cancelAnimationFrame(frame);
        frame = -1;
        theme.disconnect();
        layout.disconnect();
        stopListening();
        events.forEach(([on, name, fn]) => on.removeEventListener(name, fn));
        if (at) delete at.el.dataset.live;
    };
}
