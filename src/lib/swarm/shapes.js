import { glyphs } from './glyphs';

// Everything the swarm can turn into, as plain SVG paths. The same description
// draws the still picture in the HTML and tells the dots where to go.
//
//   key   identifies the shape
//   box   [x, y, width, height]
//   ops   painted in order. `w` strokes the path at that width instead of
//         filling it, `cut` erases, and `tone` is 'mark' (pink) or 'pale'
//   deep  how thick it is, as a share of its longest side
//   live  'wave' or 'spin', for shapes that move by themselves for a while
//   flat  faces the visitor and never tilts, for things meant to be counted

const ring = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const fix = (n) => Math.round(n * 10) / 10;
const word = (key, deep = 0.05) => ({ key, box: glyphs[key].box, ops: [{ d: glyphs[key].d }], deep });

const BARS = [0.16, 0.3, 0.22, 0.5, 0.72, 0.42, 0.9, 1, 0.62, 0.84, 0.5, 0.95, 0.7, 0.36, 0.58, 0.26, 0.4, 0.18];
export const BAR = 50; // width of one bar of the sound wave, with its gap

/** A pair of scales. -1 tips all the way to the left, 1 to the right. */
export const scales = (tilt = -0.35) => {
    const a = tilt * 0.24;
    const ends = [-1, 1].map((s) => [500 + s * 264 * Math.cos(a), 98 + s * 264 * Math.sin(a)]);
    const pans = ends.map(([x, y]) => [fix(x), fix(y), fix(y + 182)]);
    return {
        key: `scales${tilt}`,
        box: [114, 14, 772, 438],
        deep: 0.055,
        ops: [
            { d: `M500 40V420M400 436H600M${fix(ends[0][0])} ${fix(ends[0][1])}L${fix(ends[1][0])} ${fix(ends[1][1])}`, w: 24 },
            { d: ring(500, 44, 28) },
            { d: pans.map(([x, y, p]) => `M${fix(x - 104)} ${p}L${x} ${y}L${fix(x + 104)} ${p}`).join(''), w: 9 },
            { d: pans.map(([x, , p]) => `M${fix(x - 118)} ${p}h236a118 73 0 0 1 -236 0z`).join('') },
        ],
    };
};

/**
 * Counts things. Every square is one of them: `hot` of them are pink, `pale` of
 * them are light. Groups sit side by side.
 */
export const tally = (key, groups, rows) => {
    const cell = 40;
    const paths = { ink: '', mark: '', pale: '' };
    let x = 0;
    groups.forEach(({ n, hot = 0, pale = 0, scatter }) => {
        const cols = Math.ceil(n / rows);
        const chosen = new Set(scatter ? Array.from({ length: hot }, (_, i) => Math.floor(((i + 0.5) * n) / hot + ((i * 7) % 5) - 2)) : Array.from({ length: hot }, (_, i) => n - hot + i));
        for (let i = 0; i < n; i++) {
            const col = Math.floor(i / rows);
            const tone = chosen.has(i) ? 'mark' : i >= n - hot - pale ? 'pale' : 'ink';
            paths[tone] += rect(x + col * cell, (i % rows) * cell, cell - 10, cell - 10);
        }
        x += cols * cell + cell * 1.4;
    });
    return {
        key: `tally-${key}-${groups.map((g) => `${g.n}.${g.hot ?? 0}.${g.pale ?? 0}`).join('-')}`,
        box: [0, 0, x - cell * 1.4 - 10, rows * cell - 10],
        deep: 0,
        flat: true,
        ops: Object.entries(paths).flatMap(([tone, d]) => (d ? [{ d, tone: tone === 'ink' ? undefined : tone }] : [])),
    };
};

const spokes = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    const r = 235 * (0.72 + 0.28 * Math.abs(Math.sin(i * 2.7)));
    return `M${fix(300 + Math.cos(a) * 34)} ${fix(240 + Math.sin(a) * 28)}L${fix(300 + Math.cos(a) * r * 1.25)} ${fix(240 + Math.sin(a) * r)}`;
}).join('');

const NODES = [[70, 120], [200, 40], [250, 200], [110, 300], [330, 340], [420, 90], [540, 230], [640, 80], [680, 330], [500, 400], [800, 200]];
const EDGES = [[0, 1], [0, 2], [1, 2], [2, 3], [0, 3], [2, 5], [2, 4], [4, 9], [5, 7], [5, 6], [6, 7], [6, 8], [7, 10], [8, 10], [9, 8], [4, 6]];

export const shapes = {
    harsh: word('harsh', 0.047),
    hello: word('hello', 0.047),
    lost: word('lost', 0.05),
    ask: word('ask', 0.12),

    hirelens: {
        key: 'hirelens',
        box: [296, 10, 522, 446],
        deep: 0.09,
        ops: [
            { d: rect(300, 14, 330, 440) },
            { d: Array.from({ length: 6 }, (_, i) => `M344 ${78 + i * 60}H${i % 3 === 2 ? 500 : 586}`).join(''), w: 16, cut: true },
            { d: ring(610, 250, 128), cut: true },
            { d: ring(610, 250, 102), w: 34 },
            { d: 'M692 332L790 428', w: 46 },
            { d: 'M556 250H664', w: 24, tone: 'mark' },
        ],
    },
    vaani: {
        key: 'vaani',
        box: [54, 28, 884, 414],
        deep: 0.03,
        live: 'wave',
        ops: [{ d: BARS.map((q, i) => rect(56 + i * BAR, fix(235 - q * 205), 30, fix(q * 410))).join('') }],
    },
    'the-docket': scales(),
    secpipe: {
        key: 'secpipe',
        box: [316, 8, 368, 452],
        deep: 0.1,
        ops: [{ d: 'M394 220V140A106 106 0 0 1 606 140V220', w: 48 }, { d: rect(320, 206, 360, 250) }, { d: ring(500, 312, 34), cut: true }, { d: 'M500 320V388', w: 30, cut: true }],
    },
    unmaad: { key: 'unmaad', box: [0, 0, 600, 480], deep: 0, burst: true, ops: [{ d: spokes, w: 9 }] },
    finsaathi: {
        key: 'finsaathi',
        box: [346, 20, 318, 446],
        deep: 0.1,
        ops: [{ d: 'M350 46H660M350 146H660M350 46H450C610 46 610 248 450 248H366', w: 46, cap: 'butt' }, { d: 'M396 252L580 440', w: 46 }],
    },
    'para-football': {
        key: 'ball',
        box: [0, 0, 400, 400],
        deep: 0,
        live: 'spin',
        ball: true,
        ops: [
            { d: ring(200, 200, 196), tone: 'pale' },
            { d: 'M200 138L259 181L236 250H164L141 181Z' },
            { d: 'M200 138V40M259 181L352 150M236 250L294 329M164 250L106 329M141 181L48 150', w: 12 },
            { d: 'M150 12L200 42L250 12M388 140L352 150L372 246M306 366L294 329L340 300M94 366L106 329L60 300M12 140L48 150L28 246', w: 16 },
        ],
    },

    dhenu: {
        key: 'dhenu',
        box: [250, 16, 500, 440],
        deep: 0.08,
        ops: [{ d: `${rect(254, 20, 492, 330)}M330 340V450L450 340Z` }, { d: [390, 500, 610].map((x) => ring(x, 186, 34)).join(''), cut: true }, { d: ring(500, 186, 22), tone: 'mark' }],
    },
    redretail: {
        key: 'redretail',
        box: [280, 16, 440, 440],
        deep: 0.07,
        ops: [{ d: ring(500, 236, 150), w: 34 }, { d: 'M500 20V150M500 322V452M284 236H414M586 236H716', w: 34, cap: 'butt' }, { d: ring(500, 236, 34), tone: 'mark' }],
    },
    graph: {
        key: 'graph',
        box: [34, 4, 802, 432],
        deep: 0.03,
        ops: [{ d: EDGES.map(([a, b]) => `M${NODES[a].join(' ')}L${NODES[b].join(' ')}`).join(''), w: 9 }, { d: NODES.map(([x, y], i) => ring(x, y, i % 3 ? 26 : 34)).join('') }, { d: ring(540, 230, 30), tone: 'mark' }],
    },
    gavel: {
        key: 'gavel',
        box: [212, 12, 600, 440],
        deep: 0.09,
        ops: [
            { d: 'M396 204L786 38', w: 40 },
            { d: 'M339 78L444 326', w: 132, cap: 'butt' },
            { d: 'M249 93L401 29M382 374L534 310', w: 30, cap: 'butt' },
            { d: 'M340 80L444 324', w: 132, cap: 'butt' },
            { d: rect(250, 410, 330, 40) },
        ],
    },
    trophy: {
        key: 'trophy',
        box: [246, 16, 508, 440],
        deep: 0.09,
        ops: [{ d: 'M360 40H640C640 190 610 280 500 290C390 280 360 190 360 40Z' }, { d: 'M362 80H280C280 170 320 200 384 206M638 80H720C720 170 680 200 616 206', w: 26 }, { d: 'M500 280V390', w: 44 }, { d: rect(390, 392, 220, 60) }],
    },
    megaphone: {
        key: 'megaphone',
        box: [196, 26, 604, 430],
        deep: 0.07,
        ops: [{ d: 'M330 170L600 60V360L330 262Z' }, { d: rect(220, 170, 90, 92) }, { d: 'M290 276L330 430', w: 50 }, { d: 'M660 140C690 180 690 240 660 280M722 96C776 160 776 260 722 324', w: 24 }],
    },
    envelope: {
        key: 'envelope',
        box: [226, 46, 548, 368],
        deep: 0.07,
        ops: [{ d: rect(230, 50, 540, 360) }, { d: 'M262 96L500 268L738 96M262 372L418 246M738 372L582 246', w: 20, cut: true }],
    },
    glasses: {
        key: 'glasses',
        box: [100, 90, 800, 290],
        deep: 0.05,
        ops: [{ d: rect(140, 120, 290, 220), w: 40 }, { d: rect(570, 120, 290, 220), w: 40 }, { d: 'M430 200Q500 150 570 200M120 150L104 110M880 150L896 110', w: 34 }],
    },
    prompt: { key: 'prompt', box: [264, 62, 472, 346], deep: 0.08, ops: [{ d: 'M300 98L450 230L300 362', w: 62 }, { d: 'M510 372H700', w: 62, tone: 'mark' }] },
    tick: { key: 'tick', box: [250, 60, 500, 380], deep: 0.09, ops: [{ d: 'M296 260L440 394L706 106', w: 84 }] },
    bang: { key: 'bang', box: [420, 20, 160, 440], deep: 0.14, ops: [{ d: 'M450 30H550L532 310H468Z', tone: 'mark' }, { d: ring(500, 400, 50), tone: 'mark' }] },
    // One request on its way through a system
    request: { key: 'request', box: [0, 0, 100, 100], deep: 0, sphere: true, ops: [{ d: ring(50, 50, 48) }] },
};

/** Any short text, set in the site's own typeface. Only the live swarm can draw it. */
export const spell = (text) => ({ key: `text:${text}`, text, deep: 0.06 });

/** A photograph, dark where it is dark. `at` is the part to use, as shares of its size. */
export const picture = (image, at) => ({ key: `image:${image}`, image, at, deep: 0.02, flat: true });
