import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, matchPath } from 'react-router-dom';
import './fonts.css';
import './index.css';
import App from './App.jsx';
import { pages } from './routes';

const root = document.getElementById('root');
const tree = (
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
);

// Load the current page's code first, so hydration matches the prerendered HTML
const current = pages.find(({ path }) => matchPath(path, window.location.pathname)) ?? pages.at(-1);
current.Page.preload().then(() => {
    if (root.hasChildNodes()) hydrateRoot(root, tree);
    else createRoot(root).render(tree); // dev server: nothing is prerendered
});

if (import.meta.env.PROD) {
    console.info('Hello. This site is prerendered React, and its source is at https://github.com/Weasley18/portfolio-antigravity\nPress Ctrl/Cmd+K, or type `help` in the terminal on the home page.');
}
