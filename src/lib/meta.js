import { caseStudies } from '../data/caseStudies';
import { projects } from '../data/projects';
import { personalInfo } from '../data/personalInfo';
import { education } from '../data/education';
import { flagshipWords } from './simulations';

export const SITE = 'https://harshringsia.me';
const NAME = 'Harsh Ringsia';

const PAGES = {
    '/': {
        title: `${NAME} · Backend and AI engineer`,
        description:
            'Harsh Ringsia, software engineer in Bengaluru. Backend systems, LLM tooling and security pipelines, with case studies you can run, question and break.',
    },
    '/work': { title: `Work · ${NAME}`, description: `${projects.length} projects, ${flagshipWords} of them written up in full, each with a simulation you can run.` },
    '/experience': { title: `Experience · ${NAME}`, description: 'Firedesk, IIT Roorkee and freelance work, with what each role shipped.' },
    '/achievements': { title: `Achievements · ${NAME}`, description: 'Two first places, LeetCode 1768, CodeChef 1841 (4★), 10+ hackathons and certifications.' },
    '/extracurricular': { title: `Extracurricular · ${NAME}`, description: 'A startup pitch to six angel investors, workshops for 200+ students, and organising roles at MUNSoc.' },
    '/skills': { title: `Skills · ${NAME}`, description: 'Every skill traced to the project or role that used it, and the ones that are not proven yet, listed separately.' },
    '/about': { title: `About · ${NAME}`, description: 'Final-year Computer Science (Cyber Security) student in Bengaluru who likes systems that explain themselves when they fail.' },
    '/contact': { title: `Contact · ${NAME}`, description: 'Hiring for a backend or AI role? Email is fastest.' },
    '/fit': { title: `Do I fit your role? · ${NAME}`, description: 'Paste a job description and see the evidence for and against me, line by line. It runs in your browser and nothing is sent anywhere.' },
    '/trial': { title: `Harsh on trial · ${NAME}`, description: 'One counsel argues against hiring me, the other defends me with real exhibits, and you vote.' },
    '/play': { title: `Take a penalty · ${NAME}`, description: 'Five kicks against a keeper with real reflexes.', noindex: true },
    '/404': { title: `Page not found · ${NAME}`, description: 'This page does not exist.', noindex: true },
};

const STUDY_TITLES = {
    hirelens: `HireLens: an LLM résumé assessor that shows its working · ${NAME}`,
    'the-docket': `The Docket: two AI lawyers, one human jury · ${NAME}`,
    secpipe: `SecPipe: one security gate for every pull request · ${NAME}`,
    vaani: `Vaani: live speech-to-text for mixed Hindi and English · ${NAME}`,
    unmaad: `Unmaad: a festival's sponsor data, turned into a plan · ${NAME}`,
    finsaathi: `FinSaathi: one backend, three AI systems · ${NAME}`,
};

export const studySlugs = projects.map((p) => p.slug).filter((slug) => slug && caseStudies[slug]);

// Every page that is prerendered, and every one that belongs in the sitemap
export const sitePaths = [...Object.keys(PAGES).filter((p) => p !== '/404'), ...studySlugs.map((s) => `/work/${s}`)];

const clean = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname);

const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: NAME,
    url: SITE,
    image: `${SITE}${personalInfo.image}`,
    email: `mailto:${personalInfo.email}`,
    jobTitle: 'Software Engineer',
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
    affiliation: { '@type': 'CollegeOrUniversity', name: education[0].institution },
    sameAs: [personalInfo.github, personalInfo.linkedin],
};

const crumbs = (title, path) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Work', item: `${SITE}/work` },
        { '@type': 'ListItem', position: 2, name: title, item: `${SITE}${path}` },
    ],
});

/** Title, description, preview image and structured data for one path. */
export function metaFor(pathname) {
    const path = clean(pathname);
    const slug = path.match(/^\/work\/([^/]+)$/)?.[1];
    if (slug && caseStudies[slug]) {
        const cs = caseStudies[slug];
        const flagship = Boolean(STUDY_TITLES[slug]);
        return {
            path,
            title: STUDY_TITLES[slug] ?? `${cs.title} · ${NAME}`,
            description: cs.tagline,
            image: `${SITE}/og/${flagship ? slug : 'default'}.png`,
            imageAlt: flagship ? `${cs.title}: ${cs.tagline}` : `${NAME}, backend and AI engineer`,
            jsonLd: crumbs(cs.title, path),
        };
    }
    const page = PAGES[path] ?? PAGES['/404'];
    return {
        path: PAGES[path] ? path : '/404',
        image: `${SITE}/og/default.png`,
        imageAlt: `${NAME}, backend and AI engineer`,
        jsonLd: path === '/' || path === '/about' ? person : null,
        ...page,
    };
}
