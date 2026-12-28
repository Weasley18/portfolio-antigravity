// Draws the link-preview images in public/og from the site's own glasses,
// fonts and data. Run `npm run og` after changing a tagline or a headline
// number, and commit the result. It needs a browser, so it isn't part of the
// deploy build.
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';
import { caseStudies } from '../src/data/caseStudies.js';
import { looks } from '../src/data/looks.js';

const require = createRequire(import.meta.url);
const font = async (id) => `url(data:font/woff2;base64,${(await readFile(require.resolve(id))).toString('base64')}) format('woff2')`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `
@font-face { font-family: Gabarito; font-weight: 400 900; src: ${await font('@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2')}; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: var(--ground); color: #0e1a3a; font: 500 34px/1.3 Gabarito, 'Noto Sans Devanagari', sans-serif; padding: 296px 64px 0; }
svg { position: absolute; left: 0; top: 18px; width: 1200px; height: 262px; overflow: visible; }
h1 { font: 800 118px/.95 Gabarito; letter-spacing: -.035em; color: var(--tint); white-space: nowrap; }
p { margin-top: 18px; max-width: 1040px; }
footer { position: absolute; left: 64px; right: 64px; bottom: 40px; display: flex; gap: 14px; font-size: 27px; font-weight: 600; }
footer i { margin-left: auto; font-style: normal; }`;

// The same drawing as src/components/ui/Glasses.jsx, still
const SIZE = { 1: 215, 2: 190, 3: 146 };
const sign = (x, t) => (t === '×' ? `<path d="M${x - 62} 176l124 124m0-124l-124 124" stroke="var(--tint)" stroke-width="38"/>` : `<text x="${x}" y="${238 + SIZE[t.length] * 0.345}" font-size="${SIZE[t.length]}" font-weight="800" text-anchor="middle" fill="var(--tint)">${t}</text>`);
const eye = (x) => `<circle cx="${x + 26}" cy="256" r="84" fill="#0e1a3a"/><circle cx="${x + 58}" cy="224" r="22" fill="#fff"/>`;
const glasses = (lens) => `<svg viewBox="200 50 1040 376"><path d="M-2600 0L262 128V178L-2600 50ZM4040 0L1178 128V178L4040 50Z" fill="#0e1a3a"/><path d="M660 176C690 132 750 132 780 176V226C752 182 688 182 660 226Z" fill="#0e1a3a"/><path d="M300 66H640C680 66 700 92 696 132L676 312C668 376 622 410 560 410H392C324 410 282 372 272 308L246 140C240 94 262 66 300 66ZM1140 66H800C760 66 740 92 744 132L764 312C772 376 818 410 880 410H1048C1116 410 1158 372 1168 308L1194 140C1200 94 1178 66 1140 66Z" fill="#0e1a3a"/><path d="M314 104H626C650 104 660 118 657 142L640 304C634 348 604 372 558 372H396C346 372 316 346 309 300L286 148C282 120 292 104 314 104ZM1126 104H814C790 104 780 118 783 142L800 304C806 348 836 372 882 372H1044C1094 372 1124 346 1131 300L1154 148C1158 120 1148 104 1126 104Z" fill="#fff"/>${lens ? sign(472, lens[0]) + sign(968, lens[1]) : eye(472) + eye(968)}</svg>`;
const card = ({ look, title, body, label }) =>
    `<!doctype html><style>${css}</style><body style="--ground:${look?.ground[0] ?? '#9fd0ff'};--tint:${look?.tint ?? '#0e1a3a'}">${glasses(look?.lens)}<h1>${esc(title)}</h1><p>${esc(body)}</p><footer><span>${esc(label)}</span><i>harshringsia.me</i></footer>`;

const headline = {
    hirelens: '21 of 24 eval cases passed, across 120 runs',
    vaani: '5.7% word errors on mixed speech, over 230 words',
    'the-docket': '0 frames carrying the verdict before the vote',
    secpipe: '1 min 52 s to block a bad pull request',
    unmaad: 'Sample data: 321 cold attempts, 0 deals',
    finsaathi: '12 Indian languages, one backend',
};
const cards = {
    default: card({ title: 'Harsh Ringsia', body: 'I build backends and AI tools, and I look hard at how they break.', label: 'Six projects, written up in full' }),
    ...Object.fromEntries(Object.entries(headline).map(([slug, label]) => [slug, card({ look: looks[slug], title: caseStudies[slug].short ?? caseStudies[slug].title, body: caseStudies[slug].tagline, label })])),
};

await mkdir('public/og', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of Object.entries(cards)) {
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/og/${name}.png` });
    console.log(`public/og/${name}.png`);
}
await browser.close();
