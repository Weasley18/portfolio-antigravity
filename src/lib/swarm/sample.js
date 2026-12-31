import { BAR } from './shapes';

// Turns a shape into positions for the dots: x, y and depth, centred on zero,
// in the shape's own units.

const TONES = [undefined, 'mark', 'pale'];
const PAINT = ['#f00', '#0f0', '#00f'];
const cache = new Map();

let seed = 11;
export const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const canvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return [c, c.getContext('2d', { willReadFrequently: true })];
};

function paint(shape) {
    const [x, y, w, h] = shape.box;
    const k = Math.min(1.5, 900 / Math.max(w, h));
    const [c, g] = canvas(w * k, h * k);
    g.scale(k, k);
    g.translate(-x, -y);
    g.lineJoin = 'round';
    shape.ops.forEach((op) => {
        const path = new Path2D(op.d);
        const colour = PAINT[TONES.indexOf(op.tone)];
        g.globalCompositeOperation = op.cut ? 'destination-out' : 'source-over';
        g.fillStyle = g.strokeStyle = colour;
        g.lineCap = op.cap ?? 'round';
        g.lineWidth = op.w ?? 0;
        if (op.w) g.stroke(path);
        else g.fill(path);
    });
    return { c, g, k };
}

async function write(shape) {
    const font = "900 expanded 200px 'Mona Sans Variable', 'Arial Black', sans-serif";
    await document.fonts.load(font, shape.text).catch(() => {});
    const [, probe] = canvas(1, 1);
    probe.font = font;
    const m = probe.measureText(shape.text);
    const up = m.actualBoundingBoxAscent;
    const box = [-m.actualBoundingBoxLeft, -up, m.actualBoundingBoxLeft + m.actualBoundingBoxRight, up + m.actualBoundingBoxDescent];
    const k = Math.min(1, 900 / Math.max(box[2], box[3]));
    const [c, g] = canvas(box[2] * k, box[3] * k);
    g.scale(k, k);
    g.font = font;
    g.fillStyle = PAINT[0];
    g.fillText(shape.text, m.actualBoundingBoxLeft, up);
    return { c, g, k, box };
}

/** Every painted pixel, then an even draw of `count` of them. */
function scatter({ c, g, k }, box, deep, count) {
    const { data } = g.getImageData(0, 0, c.width, c.height);
    const on = [];
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 120) on.push(i / 4);
    const out = blank(count, box[2], box[3]);
    out.ink = on.length / (k * k);
    if (!on.length) return out;
    const depth = deep * Math.max(box[2], box[3]);
    for (let i = 0; i < count; i++) {
        const at = on[Math.min(on.length - 1, Math.floor(((i + random()) * on.length) / count))];
        const p = at * 4;
        out.x[i] = ((at % c.width) + random()) / k - box[2] / 2;
        out.y[i] = (Math.floor(at / c.width) + random()) / k - box[3] / 2;
        const side = random();
        out.z[i] = (side < 0.4 ? -1 : side < 0.8 ? 1 : random() * 2 - 1) * depth;
        out.tone[i] = data[p + 1] > 127 ? 1 : data[p + 2] > 127 ? 2 : 0;
    }
    return shuffle(out, count);
}

const blank = (count, w, h) => ({ x: new Float32Array(count), y: new Float32Array(count), z: new Float32Array(count), tone: new Uint8Array(count), w, h, ink: (w * h) / 2 });

// So neighbours come from everywhere when one shape turns into the next
function shuffle(out, count) {
    const lists = [out.x, out.y, out.z, out.tone];
    for (let i = count - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        lists.forEach((l) => {
            const t = l[i];
            l[i] = l[j];
            l[j] = t;
        });
    }
    return out;
}

/** A firework: ninety trails out of the middle of a sphere, falling a little. */
function firework(count, box) {
    const out = blank(count, box[2], box[3]);
    for (let i = 0; i < count; i++) {
        const trail = i % 90;
        const far = Math.floor(i / 90) / (count / 90);
        const y = 1 - (trail + 0.5) / 45;
        const r = Math.sqrt(1 - y * y);
        const a = trail * 2.39996;
        const reach = 24 + 190 * far ** 0.8;
        const loose = 2 + far * 5;
        out.x[i] = Math.cos(a) * r * reach * 1.4 + (random() - 0.5) * loose;
        out.y[i] = y * reach + 22 * far * far + (random() - 0.5) * loose;
        out.z[i] = Math.sin(a) * r * reach * 1.4;
    }
    out.ink = box[2] * box[3] * 0.34;
    return shuffle(out, count);
}

/** Points on a globe. With `patches`, the twelve dark patches of a football. */
function globe(count, box, patches) {
    const out = blank(count, box[2], box[3]);
    const R = box[2] / 2;
    const f = (1 + Math.sqrt(5)) / 2;
    const n = Math.hypot(1, f);
    const corners = [[0, 1, f], [0, 1, -f], [0, -1, f], [0, -1, -f], [1, f, 0], [1, -f, 0], [-1, f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]];
    for (let i = 0; i < count; i++) {
        const y = 1 - (2 * (i + 0.5)) / count;
        const r = Math.sqrt(1 - y * y);
        const a = i * 2.39996;
        const p = [Math.cos(a) * r, y, Math.sin(a) * r];
        const near = Math.max(...corners.map((q) => (p[0] * q[0] + p[1] * q[1] + p[2] * q[2]) / n));
        // Turned so that one patch looks at the visitor
        [p[1], p[2]] = [(p[1] * f + p[2]) / n, (p[2] * f - p[1]) / n];
        out.x[i] = p[0] * R;
        out.y[i] = p[1] * R;
        out.z[i] = p[2] * R;
        out.tone[i] = patches && near < 0.93 ? 2 : 0;
    }
    out.ink = box[2] * box[3] * 1.2;
    return shuffle(out, count);
}

const load = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });

/** A photograph in dots, crowded where there is ink. In dark mode, where there is light. */
async function halftone(shape, count, dark) {
    const img = await load(shape.image);
    const [x, y, w, h] = shape.at;
    const W = 260;
    const H = Math.round((W * h * img.naturalHeight) / (w * img.naturalWidth));
    const [, g] = canvas(W, H);
    g.drawImage(img, x * img.naturalWidth, y * img.naturalHeight, w * img.naturalWidth, h * img.naturalHeight, 0, 0, W, H);
    const { data } = g.getImageData(0, 0, W, H);
    const light = new Float32Array(W * H);
    for (let i = 0; i < light.length; i++) light[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11) / 255;
    // In dark mode the dots are light, so a pale wall behind the person would
    // fill with them. It is recognised by the colour of the top corners.
    const wall = [0, 1, 2].map((c) => (data[c + 8 * (W + 1)] + data[c + 4 * (3 * W - 4)]) / 2);
    const isWall = (i) => Math.hypot(data[i * 4] - wall[0], data[i * 4 + 1] - wall[1], data[i * 4 + 2] - wall[2]) < 46;
    const sorted = Float32Array.from(light).sort();
    const low = sorted[Math.floor(sorted.length * 0.03)];
    const high = sorted[Math.floor(sorted.length * 0.93)];
    const out = blank(count, W, H);
    for (let i = 0, tries = 0; i < count && tries < count * 60; tries++) {
        const at = Math.floor(random() * light.length);
        const lit = Math.max(0, Math.min(1, (light[at] - low) / (high - low)));
        if (dark && isWall(at)) continue;
        if (random() > (dark ? lit ** 1.7 : (1 - lit) ** 2.3)) continue;
        out.x[i] = (at % W) + random() - W / 2;
        out.y[i] = Math.floor(at / W) + random() - H / 2;
        out.z[i] = (random() - 0.5) * 6;
        i++;
    }
    out.ink = W * H * (dark ? 0.4 : 0.3);
    return out;
}

/** Positions for `count` dots. Cached, because the same shapes come back often. */
export function sample(shape, count, dark) {
    const key = `${shape.key}|${count}|${shape.image ? dark : ''}`;
    if (!cache.has(key)) {
        let result;
        if (shape.image) result = halftone(shape, count, dark);
        else if (shape.text) result = write(shape).then((art) => scatter(art, art.box, shape.deep, count));
        else if (shape.burst) result = firework(count, shape.box);
        else if (shape.ball || shape.sphere) result = globe(count, shape.box, shape.ball);
        else result = scatter(paint(shape), shape.box, shape.deep, count);
        cache.set(key, result);
        result.catch?.(() => cache.delete(key));
    }
    return cache.get(key);
}

/** How tall a dot of the sound wave stands right now, by the bar it is in. */
export const waveAt = (x, w, now) => 0.62 + 0.38 * Math.sin(now * 0.006 + Math.floor((x + w / 2) / BAR) * 1.7);
