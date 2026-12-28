// Checks the built site: every internal link and #section exists, every
// evidence link resolves, metadata is unique, and the first load stays small.
import { gzipSync } from 'node:zlib';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const BUDGET_KB = 160; // JavaScript for the first page, compressed
const dist = 'dist';
const problems = [];
const pages = new Map();

async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
        const full = join(dir, e.name);
        if (e.isDirectory()) await walk(full);
        else if (e.name === 'index.html' || (e.name.endsWith('.html') && !existsSync(join(full.replace(/\.html$/, ''), 'index.html')))) {
            const route = `/${full.slice(dist.length + 1).replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')}`;
            pages.set(route, await readFile(full, 'utf8'));
        }
    }
}
await walk(dist);

const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const exists = (path) => pages.has(path) || existsSync(join(dist, path));

function check(from, href) {
    const [path, hash] = href.split('#');
    const target = path.split('?')[0] || from;
    if (!exists(target)) problems.push(`${from} links to ${href}, which does not exist`);
    else if (hash && pages.has(target) && !idsOf(pages.get(target)).has(hash)) problems.push(`${from} links to ${href}, but there is no #${hash}`);
}

for (const [route, html] of pages) {
    for (const m of html.matchAll(/<a\s[^>]*href="((?:\/|#)[^"]*)"/g)) check(route, m[1].replace(/&amp;/g, '&'));
    if (/\/#\//.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) problems.push(`${route} still has an old #/ link`);
}

// Links that only appear after a click
const { evidence } = await import('../src/data/evidence.js');
const { results } = await import('../src/data/results.js');
evidence.forEach((e) => check(`evidence "${e.id}"`, e.source.path));
results.forEach((r) => check('the results log', r.to));

const titles = new Map();
for (const [route, html] of pages) {
    if (route === '/projects') continue;
    const title = html.match(/<title>([^<]*)/)?.[1];
    if (titles.has(title)) problems.push(`${route} and ${titles.get(title)} share the title "${title}"`);
    titles.set(title, route);
    for (const [what, re] of [['description', /name="description" content="[^"]{20,}/], ['preview image', /property="og:image" content="https/], ['one h1', /^(?:(?!<h1)[\s\S])*<h1(?:(?!<h1)[\s\S])*$/]]) if (!re.test(html)) problems.push(`${route} is missing: ${what}`);
    const image = html.match(/og:image" content="https:\/\/harshringsia\.me([^"]+)/)?.[1];
    if (image && !existsSync(join(dist, image))) problems.push(`${route} points to ${image}, which was not built`);
}

// What the home page downloads before anything is clicked: the entry script,
// its static imports, and the home page chunk with its own.
const assets = join(dist, 'assets');
const files = await readdir(assets);
const seen = new Set();
async function follow(file) {
    if (seen.has(file)) return;
    seen.add(file);
    const code = await readFile(join(assets, file), 'utf8');
    for (const m of code.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)) await follow(m[1]);
}
await follow(pages.get('/').match(/src="\/assets\/([^"]+\.js)"/)[1]);
await follow(files.find((f) => /^Home-.*\.js$/.test(f)));
let bytes = 0;
for (const f of seen) bytes += gzipSync(await readFile(join(assets, f))).length;
const kb = Math.round(bytes / 1024);
if (kb > BUDGET_KB) problems.push(`the home page loads ${kb} KB of JavaScript, over the ${BUDGET_KB} KB budget`);

if (problems.length) {
    console.error(problems.map((p) => `✗ ${p}`).join('\n'));
    process.exit(1);
}
console.log(`✓ ${pages.size} pages, all links and sections resolve\n✓ home page JavaScript: ${kb} KB of ${BUDGET_KB} KB`);
