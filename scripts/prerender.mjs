// Turns the built app into real pages. For every route it renders the HTML,
// writes page-specific metadata, and adds a content security policy.
//
// GitHub Pages serves dist/work/secpipe.html at /work/secpipe with no redirect.
// Each page is also written as <route>/index.html, so a trailing slash works.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = 'dist';
const ssrDir = '.ssr';
const { setup, render, metaFor, sitePaths } = await import(pathToFileURL(join(process.cwd(), ssrDir, 'entry-server.js')).href);
await setup();

const SITE = 'https://harshringsia.me';
const template = await readFile(join(dist, 'index.html'), 'utf8');
const assets = await readdir(join(dist, 'assets'));
const hasProof = existsSync(join(dist, 'deploy.json')); // written by CI after the gate

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The two fonts above the fold on every page
const preloads = [/^sofia-sans-extra-condensed-latin-wght-normal.*\.woff2$/, /^sofia-sans-latin-wght-normal.*\.woff2$/]
    .map((re) => assets.find((f) => re.test(f)))
    .filter(Boolean)
    .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

// GitHub Pages can't send headers, so the policy travels in a meta tag.
// Inline scripts are allowed by hash only.
const hashes = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
const csp = [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    'frame-src https://drive.google.com https://www.youtube-nocookie.com https://kolkata-street-football.netlify.app',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
].join('; ');

function page(url, { path = url, html = render(url) } = {}) {
    const m = metaFor(path);
    const canonical = `${SITE}${m.path === '/' ? '/' : m.path}`;
    const head = [
        `<title>${esc(m.title)}</title>`,
        `<meta name="description" content="${esc(m.description)}" />`,
        m.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`,
        '<meta property="og:site_name" content="Harsh Ringsia" />',
        `<meta property="og:type" content="${path.startsWith('/work/') ? 'article' : 'website'}" />`,
        `<meta property="og:title" content="${esc(m.title)}" />`,
        `<meta property="og:description" content="${esc(m.description)}" />`,
        `<meta property="og:url" content="${canonical}" />`,
        `<meta property="og:image" content="${m.image}" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        ...preloads,
        hasProof ? '<link rel="deploy-proof" href="/deploy.json" />' : '',
        m.jsonLd ? `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>` : '',
    ].filter(Boolean);
    return template
        .replace('<!--csp-->', `<meta http-equiv="Content-Security-Policy" content="${csp}" />`)
        .replace(/<!--meta-->[\s\S]*?<!--\/meta-->/, () => head.join('\n  '))
        .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
}

async function write(file, content) {
    const full = join(dist, file);
    await mkdir(dirname(full), { recursive: true });
    await writeFile(full, content);
}

for (const path of sitePaths) {
    const html = page(path);
    if (path === '/') await write('index.html', html);
    else {
        await write(`${path.slice(1)}.html`, html);
        await write(`${path.slice(1)}/index.html`, html);
    }
}

// Any address that isn't a page gets this one, with a 404 status
await write('404.html', page('/404'));

// The one address that moved
await write(
    'projects.html',
    `<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>Moved to /work</title><link rel="canonical" href="${SITE}/work" /><meta http-equiv="refresh" content="0; url=/work" /></head><body><a href="/work">This page is now at /work</a></body></html>`,
);

const listed = sitePaths.filter((p) => !metaFor(p).noindex);
await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
);
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${sitePaths.length} pages, 404.html, sitemap.xml and robots.txt`);
