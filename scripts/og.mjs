// Draws the link-preview images in public/og from the site's own colours,
// fonts and data. Run `npm run og` after changing a tagline or a headline
// number, and commit the result. It needs a browser, so it isn't part of the
// deploy build.
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';
import { caseStudies } from '../src/data/caseStudies.js';
import { projects } from '../src/data/projects.js';

const require = createRequire(import.meta.url);
const font = async (id) => `url(data:font/woff2;base64,${(await readFile(require.resolve(id))).toString('base64')}) format('woff2')`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `
@font-face { font-family: Archivo; font-weight: 100 900; src: ${await font('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')}; }
@font-face { font-family: Plex; font-weight: 400; src: ${await font('@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2')}; }
@font-face { font-family: Mono; font-weight: 400; src: ${await font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #0e1317; color: #e9f3fe; font-family: Plex; padding: 64px 72px 56px; display: flex; flex-direction: column; }
header { display: flex; align-items: center; gap: 18px; font: 600 28px Archivo; letter-spacing: -0.02em; }
svg { width: 48px; height: 48px; }
h1 { font: 600 112px/1 Archivo; letter-spacing: -0.035em; margin-top: auto; }
h1.long { font-size: 76px; line-height: 1.06; max-width: 1000px; }
h1 em { font-style: normal; color: #df7c8e; }
p { font-size: 34px; line-height: 1.35; color: #9aa7b4; margin-top: 22px; max-width: 900px; }
footer { display: flex; align-items: baseline; gap: 20px; margin-top: 44px; padding-top: 28px; border-top: 2px solid #252a2f; }
b { font: 600 52px/1 Archivo; letter-spacing: -0.02em; }
footer span { font-size: 26px; color: #9aa7b4; }
footer i { margin-left: auto; font: 400 24px Mono; color: #8ab8e6; }`;

const mark =
    '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1d262f"/><path d="M17 20 L31 32 L17 44" fill="none" stroke="#df7c8e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="34" y="40" width="15" height="6" rx="3" fill="#8ab8e6"/></svg>';
const card = ({ title, long, body, value, label }) =>
    `<!doctype html><style>${css}</style><header>${mark}Harsh Ringsia</header><h1 class="${long ? 'long' : ''}">${title}</h1>${body ? `<p>${esc(body)}</p>` : ''}<footer><b>${esc(value)}</b><span>${esc(label)}</span><i>harshringsia.me</i></footer>`;

const cards = {
    default: { title: 'I build the backend behind AI products: queues, evals and <em>security gates</em>.', long: true, value: `${projects.filter((p) => p.isFlagship).length} systems`, label: 'written up in full, each with a simulation to run' },
    ...Object.fromEntries(
        [
            ['hirelens', '21/24', 'eval cases passed, across 120 runs'],
            ['vaani', '5.7%', 'word errors on mixed Hindi and English, 230 words'],
            ['unmaad', '24 to 0', 'deals from warm introductions, and from cold outreach'],
            ['the-docket', '0', 'frames carrying the verdict before the vote'],
            ['secpipe', '1 min 52 s', 'to block a bad pull request'],
            ['finsaathi', '27 models', 'behind one login'],
        ].map(([slug, value, label]) => [slug, { title: esc(caseStudies[slug].title), body: caseStudies[slug].tagline, value, label }]),
    ),
};

await mkdir('public/og', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, data] of Object.entries(cards)) {
    await page.setContent(card(data));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/og/${name}.png` });
    console.log(`public/og/${name}.png`);
}
await browser.close();
