// Draws the link-preview images in public/og from the site's own keys,
// fonts and data. Run `npm run og` after changing a tagline or a headline
// number, and commit the result. It needs a browser, so it isn't part of the
// deploy build.
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from '@playwright/test';
import { caseStudies } from '../src/data/caseStudies.js';
import { keys, projectKey } from '../src/data/keys.js';

const require = createRequire(import.meta.url);
const font = async (id) => `url(data:font/woff2;base64,${(await readFile(require.resolve(id))).toString('base64')}) format('woff2')`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `
@font-face { font-family: Display; font-weight: 1 1000; src: ${await font('@fontsource-variable/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-wght-normal.woff2')}; }
@font-face { font-family: Sofia; font-weight: 1 1000; src: ${await font('@fontsource-variable/sofia-sans/files/sofia-sans-latin-wght-normal.woff2')}; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #cbd2db; color: #17191d; font: 500 32px/1.3 Sofia; overflow: hidden; }
.plate { position: absolute; inset: 0; padding: 56px 64px; display: flex; flex-direction: column; background: var(--c); }
.key { position: absolute; top: 56px; right: 64px; display: grid; place-items: center; width: 124px; height: 116px; border-radius: 24px; font: 800 58px/1 Sofia; background: color-mix(in srgb, var(--c) 45%, white); box-shadow: 0 12px 0 var(--cs); }
h1 { font: 900 212px/.8 Display; letter-spacing: -.015em; margin-top: auto; white-space: nowrap; }
p { font-size: 36px; margin-top: 34px; max-width: 980px; }
footer { display: flex; align-items: baseline; gap: 18px; margin-top: 34px; padding-top: 26px; border-top: 3px solid rgba(23,25,29,.34); font-size: 28px; font-weight: 600; }
footer b { font: 900 60px/.8 Display; }
footer i { margin-left: auto; font-style: normal; }
.home h1 { font-size: 230px; margin: 52px 0 0 64px; }
.board { position: absolute; left: 64px; right: 64px; top: 292px; padding: 26px 26px 0; border-radius: 34px; background: #25282e; display: flex; flex-direction: column; gap: 17px; height: 420px; }
.row { display: flex; gap: 10px; }
.k { flex: var(--u) 1 0; height: 92px; border-radius: 14px; padding: 12px 14px; font: 800 30px/1 Sofia; background: var(--c, #f5f6f8); box-shadow: 0 10px 0 var(--cs, #9da6b3); }
.mod { background: #666e7b; color: #fff; box-shadow: 0 10px 0 #434955; }`;

const card = ({ slug, title, body, value, label }) => {
    const { letter, c, cs } = projectKey(slug);
    return `<!doctype html><style>${css}</style><div class="plate" style="--c:${c};--cs:${cs}"><div class="key">${letter}</div><h1>${esc(title)}</h1><p>${esc(body)}</p><footer><b>${esc(value)}</b><span>${esc(label)}</span><i>harshringsia.me</i></footer></div>`;
};
const row = (first, letters, last) =>
    `<div class="row">${[first, ...letters, last].map((id) => (Array.isArray(id) ? `<div class="k mod" style="--u:${id[1]}">${id[0]}</div>` : `<div class="k" style="--u:1;${keys[id.toLowerCase()]?.c ? `--c:${keys[id.toLowerCase()].c};--cs:${keys[id.toLowerCase()].cs}` : ''}">${esc(id)}</div>`)).join('')}</div>`;
const homeCard = `<!doctype html><style>${css}</style><div class="home"><h1>Harsh Ringsia</h1><div class="board">${row(['tab', 1.5], [...'QWERTYUIOP'], ['delete', 1.5])}${row(['caps', 1.8], [...'ASDFGHJKL'], ['enter', 2.2])}${row(['shift', 2.3], [...'ZXCVBNM,.'], ['shift', 1.7])}</div></div>`;

const headline = {
    hirelens: ['21/24', 'eval cases passed, across 120 runs'],
    vaani: ['5.7%', 'word errors on mixed speech, over 230 words'],
    'the-docket': ['0', 'frames carrying the verdict before the vote'],
    secpipe: ['1:52', 'minutes to block a bad pull request'],
    unmaad: ['24 to 0', 'deals from warm introductions, and from cold ones'],
    finsaathi: ['12', 'Indian languages, one backend'],
};
const cards = {
    default: homeCard,
    ...Object.fromEntries(Object.entries(headline).map(([slug, [value, label]]) => [slug, card({ slug, title: caseStudies[slug].short ?? caseStudies[slug].title, body: caseStudies[slug].tagline, value, label })])),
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
