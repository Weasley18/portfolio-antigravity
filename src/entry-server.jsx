import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { pages } from './routes';
import { metaFor, sitePaths } from './lib/meta';

// Used by scripts/prerender.mjs at build time. Nothing here ships to browsers.
export async function setup() {
    await Promise.all(pages.map(({ Page }) => Page.preload()));
}

export const render = (url) =>
    renderToString(
        <StaticRouter location={url}>
            <App />
        </StaticRouter>,
    );

export { metaFor, sitePaths };
