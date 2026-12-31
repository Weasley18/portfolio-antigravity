// Draws the link-preview images in public/og with the site's own shapes, fonts
// and data. Run `npm run og` after changing a tagline or a headline number, and
// commit the result. It needs a browser, so it isn't part of the deploy build.
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';
import { caseStudies } from '../src/data/caseStudies.js';

const require = createRequire(import.meta.url);
const font = async (id) => `url(data:font/woff2;base64,${(await readFile(require.resolve(id))).toString('base64')}) format('woff2')`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `
@font-face { font-family: Mona; font-weight: 200 900; font-stretch: 75% 125%; src: ${await font('@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2')}; }
@font-face { font-family: Onest; font-weight: 100 900; src: ${await font('@fontsource-variable/onest/files/onest-latin-wght-normal.woff2')}; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #e6e8ff; color: #1a12d8; font: 500 30px/1.35 Onest, sans-serif; }
canvas { position: absolute; inset: 0; width: 1200px; height: 630px; }
main { position: absolute; left: 60px; right: 60px; bottom: 108px; }
h1 { font: 850 expanded 80px/1 Mona; letter-spacing: -.035em; white-space: nowrap; }
p { margin-top: 18px; max-width: 980px; text-wrap: balance; }
.home p { font: 600 expanded 38px/1.24 Mona; letter-spacing: -.02em; }
footer { position: absolute; left: 60px; right: 60px; bottom: 34px; padding-top: 16px; border-top: 4px solid; display: flex; justify-content: space-between; font-size: 25px; font-weight: 600; }`;

const card = ({ title, body, label }) => `<!doctype html><style>${css}</style><body class="${title ? '' : 'home'}"><canvas width="2400" height="1260"></canvas><main>${title ? `<h1>${esc(title)}</h1>` : ''}<p>${esc(body)}</p></main><footer><span>${esc(label)}</span><span>harshringsia.me</span></footer>`;

const headline = {
    hirelens: '21 of 24 eval cases passed, across 120 runs',
    vaani: '5.7% word errors on mixed speech, over 230 words',
    'the-docket': '0 frames carrying the verdict before the vote',
    secpipe: '1 min 52 s to block a bad pull request',
    unmaad: 'Sample data: 321 cold attempts, 0 deals',
    finsaathi: '12 languages, one backend',
};
const cards = {
    default: { shape: 'harsh', box: [60, 44, 1080, 280], body: 'I build AI backends that show their evidence.', label: 'Six projects, written up in full' },
    ...Object.fromEntries(Object.entries(headline).map(([slug, label]) => [slug, { shape: slug, box: [560, 36, 580, 372], title: caseStudies[slug].short ?? caseStudies[slug].title, body: caseStudies[slug].tagline, label }])),
};

// The dev server hands the browser the same modules the site uses
const server = await createServer({ server: { port: 0 }, logLevel: 'error' });
await server.listen();
await mkdir('public/og', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`${server.resolvedUrls.local[0]}robots.txt`);
for (const [name, c] of Object.entries(cards)) {
    await page.setContent(card(c));
    await page.evaluate(async ({ shape, box, base }) => {
        await document.fonts.ready;
        const { shapes } = await import(`${base}src/lib/swarm/shapes.js`);
        const { sample } = await import(`${base}src/lib/swarm/sample.js`);
        const n = 13000;
        const at = sample(shapes[shape], n);
        const g = document.querySelector('canvas').getContext('2d');
        g.scale(2, 2);
        const k = Math.min(box[2] / at.w, box[3] / at.h);
        const [cx, cy] = [shape === 'harsh' ? box[0] + box[2] / 2 : box[0] + box[2] - (at.w * k) / 2, box[1] + box[3] / 2];
        const lens = 1.15 * Math.max(at.w, at.h) * k;
        const size = Math.min(3.6, Math.max(1.8, 1.15 * Math.sqrt((at.ink * k * k) / n)));
        for (const layer of ['#8d8bff', '#1a12d8', '#e0006d'])
            for (let i = 0; i < n; i++) {
                const z = at.z[i] * k;
                const colour = at.tone[i] === 1 ? '#e0006d' : at.tone[i] === 2 || z > lens * 0.006 ? '#8d8bff' : '#1a12d8';
                if (colour !== layer) continue;
                const q = lens / (lens + z);
                g.fillStyle = colour;
                g.fillRect(cx + at.x[i] * k * q - size / 2, cy + at.y[i] * k * q - size / 2, size, size);
            }
    }, { ...c, base: server.resolvedUrls.local[0] });
    await page.screenshot({ path: `public/og/${name}.png` });
    console.log(`public/og/${name}.png`);
}
await browser.close();
await server.close();
