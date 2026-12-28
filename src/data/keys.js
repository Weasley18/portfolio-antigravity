import { projects } from './projects.js';

// What each key on the home page does. Lower-case names, as the browser
// reports them. `c` and `cs` are the face and side of a coloured key; the same
// colours follow a project to its card and its case study.
//
//   to      a page on this site
//   href    somewhere else
//   action  'lights', 'sounds' or 'type'
const count = projects.filter((p) => p.isFlagship).length;

export const keys = {
    h: { name: 'HireLens', slug: 'hirelens', c: '#ff7452', cs: '#b83f22', line: 'Checks a résumé against a job and quotes the line behind every claim. It passed 21 of 24 evals, and the page tells you about the other three.' },
    v: { name: 'Vaani', slug: 'vaani', c: '#2cc7a6', cs: '#137b65', line: 'Writes down Hindi and English the way you mix them, while you talk. Lose the network for up to a minute and it keeps your words.' },
    d: { name: 'The Docket', short: 'Docket', slug: 'the-docket', c: '#b08cff', cs: '#6a43c4', line: 'Two AI lawyers argue the case, and people in the room are the jury. The AI is never told the verdict.' },
    s: { name: 'SecPipe', slug: 'secpipe', c: '#ffc83d', cs: '#b07f00', line: 'Eighteen security scanners and one verdict. It stopped a bad pull request in 1 minute 52 seconds.' },
    u: { name: 'Unmaad', slug: 'unmaad', c: '#5fb0ff', cs: '#1f66ad', line: 'A sample season of festival sponsorship: 321 cold attempts, no deals. Next season’s plan follows from the numbers.' },
    f: { name: 'FinSaathi', slug: 'finsaathi', c: '#a4d94a', cs: '#618a1a', line: 'Money advice in 12 Indian languages. Python does the sums, and the LLM does the talking.' },
    p: { name: 'Para Football', short: 'Football', slug: 'para-football', c: '#ff9fc6', cs: '#b8517f', line: 'Kolkata street football in a browser tab, with hand-written physics. It took five hours and uses no asset files.' },

    w: { name: 'All the work', short: 'Work', to: '/work', line: `${projects.length} projects. ${count} are written up in full, each with something you can run or break.` },
    e: { name: 'Experience', short: 'Jobs', to: '/experience', line: 'Ten months building APIs at Firedesk, a research summer with IIT Roorkee, and two client websites.' },
    c: { name: 'Contests', to: '/achievements', line: '1768 on LeetCode, a peak of 1841 on CodeChef, and first place twice.' },
    x: { name: 'Extras', to: '/extracurricular', line: 'A startup pitched to six angel investors, workshops for 200+ students, and organising roles at MUNSoc.' },
    k: { name: 'Skills', to: '/skills', line: 'Every skill links to the work that proves it. The ones with no proof yet are listed apart.' },
    a: { name: 'About me', short: 'About', to: '/about', line: 'Final-year computer science in Bengaluru, by way of Bandel. I like systems that explain themselves when they fail.' },
    t: { name: 'On trial', short: 'Trial', to: '/trial', line: 'Two lawyers argue over whether to hire me. The exhibits are real, and you are the jury.' },
    r: { name: 'Résumé', href: '/Harsh_Ringsia_Resume.pdf', line: 'The short version, as a PDF. What it claims, this site shows.' },
    g: { name: 'GitHub', href: 'https://github.com/Weasley18', line: 'The code behind these keys, and the commits that got it wrong first.' },
    ' ': { name: 'Do I fit?', short: 'Do I fit your role?', to: '/fit', line: 'Paste a job description. You get the evidence for each requirement, or a plain no.' },
    enter: { name: 'Hire me', to: '/contact', line: 'I graduate in 2027 and I am open to internships on backend and AI teams. Tell me what yours is building.' },

    n: { name: 'Night', action: 'lights' },
    m: { name: 'Sounds', action: 'sounds' },
    '/': { name: 'Type', action: 'type' },
    escape: { name: 'Home' },
};

export const home = { name: 'Press a key.', line: 'I’m Harsh, a backend and AI engineer in Bengaluru. The coloured keys are my projects, and your own keyboard works too.', touchLine: 'I’m Harsh, a backend and AI engineer in Bengaluru. Tap a key to read about it, and tap it again to open it.' };

// Words worth spelling out
export const words = {
    hire: { name: 'You said it.', line: 'H, I, R, E. That is the best thing anyone has typed here.', to: '/contact', cta: 'Get in touch' },
    harsh: { name: 'That’s me.', line: 'Five letters, and most of them are projects. Try them one at a time.', to: '/about', cta: 'More about me' },
    help: { name: 'Gladly.', line: 'Coloured keys are projects and labelled keys are pages. Press one to read about it, and again to open it. The slash key gives you a terminal.' },
};

const PLAIN = { c: '#eceff3', cs: '#9da6b3' };
const bySlug = Object.fromEntries(Object.entries(keys).filter(([, k]) => k.slug).map(([id, k]) => [k.slug, { letter: id.toUpperCase(), c: k.c, cs: k.cs }]));

/** The letter and colours of a project's key. Projects without one get plain plastic. */
export const projectKey = (slug) => bySlug[slug] ?? { letter: null, ...PLAIN };
export const keyStyle = ({ c, cs }) => ({ '--c': c, '--cs': cs });
