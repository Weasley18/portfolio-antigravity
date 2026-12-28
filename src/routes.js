import { preloadable } from './lib/preloadable';

// Every page, code-split. `path` uses react-router syntax.
export const pages = [
    { path: '/', Page: preloadable(() => import('./pages/Home')) },
    { path: '/work', Page: preloadable(() => import('./pages/Work')) },
    { path: '/work/:slug', Page: preloadable(() => import('./pages/CaseStudy')) },
    { path: '/experience', Page: preloadable(() => import('./pages/Experience')) },
    { path: '/achievements', Page: preloadable(() => import('./pages/Achievements')) },
    { path: '/extracurricular', Page: preloadable(() => import('./pages/Extracurricular')) },
    { path: '/skills', Page: preloadable(() => import('./pages/Skills')) },
    { path: '/about', Page: preloadable(() => import('./pages/About')) },
    { path: '/contact', Page: preloadable(() => import('./pages/Contact')) },
    { path: '/fit', Page: preloadable(() => import('./pages/Fit')) },
    { path: '/trial', Page: preloadable(() => import('./pages/Trial')) },
    { path: '/play', Page: preloadable(() => import('./pages/Play')) },
    { path: '*', Page: preloadable(() => import('./pages/NotFound')) },
];
