import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';
import { personalInfo } from '../data/personalInfo';
import { skills } from '../data/skills';
import { EXTRA_SKILLS, evidenceFor, LEVEL_LABEL } from '../data/evidence';
import { matchSkill } from './fit/dictionary';

// One registry for the terminal on the home page and the Cmd+K palette.
//
// run(args) returns { lines, action, say }. `say` is for the dots to spell. Lines are { text, tone, to }; actions
// are plain data ({ go }, { theme }, { copy }, { open }, { clear }) that the
// caller carries out, so everything here can be tested without a browser.

const line = (text, tone = 'plain', to) => ({ text, tone, to });

export const PAGES = [
    { name: 'home', to: '/', label: 'Home' },
    { name: 'work', to: '/work', label: 'Work', aliases: ['projects'] },
    { name: 'fit', to: '/fit', label: 'Do I fit your role?', hint: 'Paste a job description', aliases: ['job', 'match', 'jd'] },
    { name: 'trial', to: '/trial', label: 'Harsh on trial', hint: 'Two counsel, one jury: you', aliases: ['court', 'jury'] },
    { name: 'experience', to: '/experience', label: 'Experience', aliases: ['jobs', 'education'] },
    { name: 'skills', to: '/skills', label: 'Skills' },
    { name: 'achievements', to: '/achievements', label: 'Achievements', aliases: ['contests', 'certifications'] },
    { name: 'extracurricular', to: '/extracurricular', label: 'Extracurricular' },
    { name: 'about', to: '/about', label: 'About' },
    { name: 'contact', to: '/contact', label: 'Contact', aliases: ['email', 'phone', 'linkedin'] },
    { name: 'football', to: '/play', label: 'Take a penalty', hint: 'Five kicks', aliases: ['play', 'game', 'penalty'] },
];

export const PROJECTS = projects
    .filter((p) => p.slug && caseStudies[p.slug])
    .map((p) => ({ name: p.slug, to: `/work/${p.slug}`, label: p.title, hint: caseStudies[p.slug].tagline, aliases: [p.title.toLowerCase(), p.slug.replace(/-/g, ' '), p.slug.replace(/^the-/, '')] }));

const norm = (s) => s.toLowerCase().trim().replace(/^\//, '').replace(/^work\//, '');

export function findTarget(query) {
    const q = norm(query);
    if (!q) return null;
    const all = [...PROJECTS, ...PAGES];
    return all.find((t) => t.name === q || t.label.toLowerCase() === q || t.aliases?.includes(q)) ?? all.find((t) => t.name.startsWith(q) || t.label.toLowerCase().startsWith(q)) ?? null;
}

const study = (slug) => caseStudies[slug];
const row = (slug, key) => study(slug).runTable.rows.find(([k]) => k === key)[1];

const WHY = {
    '21/24': () => ({
        say: '21/24',
        lines: [
            line('hirelens: 21 of 24 eval cases passed. The other 3 were flagged, and I left them on the page.'),
            line(`flagged   ${row('hirelens', 'Flagged')}`, 'warn'),
            line('The same runs also exposed 3 bugs in the harness itself. All fixed.', 'pass'),
            line('Read what broke', 'link', '/work/hirelens#what-broke'),
        ],
    }),
    '13/14': () => ({
        say: '13/14',
        lines: [
            line('secpipe: 13 of 14 planted flaws were caught, 11 of them by two or more tools.'),
            line('missed    #11, no failed-login logging or rate limit. No scanner can see it.', 'warn'),
            line('Unit tests and runtime rules cover it instead.', 'pass'),
            line('Read what broke', 'link', '/work/secpipe#what-broke'),
        ],
    }),
};

const go = (target) => ({ lines: [line(`opening ${target.label}`, 'pass')], action: { go: target.to } });

export const COMMANDS = [
    {
        name: 'help',
        summary: 'list commands',
        run: () => ({ lines: COMMANDS.filter((c) => !c.hidden).map((c) => line(`${(c.usage ?? c.name).padEnd(20)}${c.summary}`)) }),
    },
    { name: 'ls', summary: 'list projects', run: () => ({ lines: PROJECTS.map((p) => line(`${p.name.padEnd(15)}${p.hint}`, 'link', p.to)) }) },
    {
        name: 'open',
        usage: 'open <name>',
        summary: 'open a project or page',
        complete: () => [...PROJECTS, ...PAGES].map((t) => t.name),
        run: (args) => {
            const target = findTarget(args.join(' '));
            if (target) return go(target);
            return { lines: [line(args.length ? `nothing called "${args.join(' ')}". Try ls.` : 'open what? Try ls, then open secpipe.', 'warn')] };
        },
    },
    {
        name: 'whoami',
        summary: 'who I am, in three lines',
        run: () => ({
            lines: [
                line('Harsh Ringsia. Final-year Computer Science (Cyber Security) student in Bengaluru.'),
                line('I build the backend behind AI products: queues, evals and security gates.'),
                line('Last shipped at Firedesk. Open to internships.', 'pass'),
            ],
        }),
    },
    {
        name: 'why',
        usage: 'why 21/24',
        summary: 'explain a number that is not perfect',
        complete: () => Object.keys(WHY),
        run: ([n]) => (WHY[n] ? WHY[n]() : { lines: [line('I can explain two: why 21/24 and why 13/14.', 'warn')] }),
    },
    {
        name: 'run',
        usage: 'run evals',
        summary: 'replay the HireLens eval summary',
        complete: () => ['evals'],
        run: ([what]) =>
            what === 'evals' || !what
                ? { lines: [line('replaying the recorded summary, not a live run', 'comment'), ...study('hirelens').hero.lines.filter((l) => l.text), line('Run the harness yourself', 'link', '/work/hirelens#try-it')] }
                : { lines: [line('only evals can be replayed: run evals', 'warn')] },
    },
    {
        name: 'skill',
        usage: 'skill <name>',
        summary: 'show the evidence for a skill',
        complete: () => Object.values(skills).flat(),
        run: (args) => {
            const query = args.join(' ');
            if (!query) return { lines: [line('which one? Try skill redis.', 'warn')] };
            const names = [...Object.values(skills).flat(), ...EXTRA_SKILLS];
            const name = names.find((s) => s.toLowerCase() === query.toLowerCase()) ?? names.find((s) => s.toLowerCase().split('/').includes(query.toLowerCase())) ?? matchSkill(query);
            const found = name ? evidenceFor(name) : [];
            if (!found.length) return { lines: [line(`no evidence for ${name ?? query} yet.`, 'warn')] };
            return {
                lines: [
                    line(`${name}: ${found.length} ${found.length === 1 ? 'piece' : 'pieces'} of evidence`, 'prompt'),
                    ...found.slice(0, 4).map((e) => line(`[${LEVEL_LABEL[e.level].toLowerCase()}] ${e.claim}`, 'link', e.source.path)),
                ],
            };
        },
    },
    {
        name: 'spell',
        usage: 'spell <word>',
        summary: 'write it in dots',
        run: (args) => {
            const word = args.join(' ').slice(0, 9).toUpperCase();
            return word ? { lines: [line(`spelling ${word}`, 'pass')], say: word } : { lines: [line('spell what? Try your name.', 'warn')] };
        },
    },
    { name: 'fit', summary: 'check me against your job description', run: () => go(findTarget('fit')) },
    { name: 'trial', summary: 'put me on trial', run: () => go(findTarget('trial')) },
    { name: 'play', usage: 'play football', summary: 'take a penalty', complete: () => ['football'], run: () => go(findTarget('football')) },
    {
        name: 'theme',
        usage: 'theme light|dark',
        summary: 'switch theme',
        complete: () => ['light', 'dark'],
        run: ([t]) => (t === 'light' || t === 'dark' ? { lines: [line(`theme set to ${t}`, 'pass')], action: { theme: t } } : { lines: [line('theme light, or theme dark', 'warn')] }),
    },
    { name: 'resume', summary: 'open my résumé (PDF)', run: () => ({ lines: [line('opening the résumé', 'pass')], action: { open: personalInfo.resumeUrl } }) },
    { name: 'email', summary: 'copy my email address', run: () => ({ lines: [line(personalInfo.email, 'pass')], action: { copy: personalInfo.email } }) },
    { name: 'clear', summary: 'clear the screen', run: () => ({ lines: [], action: { clear: true } }) },
    {
        name: 'sudo',
        hidden: true,
        run: (args) =>
            args.join(' ').toLowerCase() === 'hire harsh'
                ? { lines: [line('Permission granted.', 'pass'), line(personalInfo.email), line('Write to me', 'link', `mailto:${personalInfo.email}`)], action: { copy: personalInfo.email } }
                : { lines: [line('harsh is not in the sudoers file. This incident will be reported. (Try: sudo hire harsh)', 'warn')] },
    },
];

const distance = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j += 1) d[0][j] = j;
    for (let i = 1; i <= a.length; i += 1)
        for (let j = 1; j <= b.length; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
};

/** Runs one line of input. Never throws, whatever was typed. */
export function runCommand(input) {
    const words = input.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return { lines: [] };
    const name = words[0].toLowerCase();
    const command = COMMANDS.find((c) => c.name === name);
    if (command) return command.run(words.slice(1));
    // "secpipe" on its own is clear enough
    const target = findTarget(words.join(' '));
    if (target && words.join(' ').length > 2) return go(target);
    const [closest] = COMMANDS.filter((c) => !c.hidden)
        .map((c) => ({ c, d: distance(name, c.name) }))
        .sort((a, b) => a.d - b.d);
    return { lines: [line(closest.d <= 2 ? `${name}: not found. Did you mean ${closest.c.name}?` : `${name}: not found. Try help.`, 'warn')] };
}

/** The rest of the word being typed, or '' when there is nothing to complete. */
export function completion(input) {
    if (!input.trim() || input.endsWith(' ')) return '';
    const words = input.split(/\s+/);
    const last = words[words.length - 1].toLowerCase();
    if (words.length === 1) {
        const c = COMMANDS.find((x) => !x.hidden && x.name.startsWith(last) && x.name !== last);
        return c ? c.name.slice(last.length) : '';
    }
    const command = COMMANDS.find((c) => c.name === words[0].toLowerCase());
    const typed = words.slice(1).join(' ').toLowerCase();
    const option = command?.complete?.().find((o) => o.toLowerCase().startsWith(typed) && o.toLowerCase() !== typed);
    return option ? option.slice(typed.length) : '';
}

/** Items for the palette: pages, projects, actions, then skills. */
export const paletteItems = [
    ...PAGES.map((p) => ({ id: `page-${p.name}`, group: 'Pages', label: p.label, hint: p.hint, keywords: [p.name, ...(p.aliases ?? [])].join(' '), action: { go: p.to } })),
    ...PROJECTS.map((p) => ({ id: `project-${p.name}`, group: 'Projects', label: p.label, hint: p.hint, keywords: p.aliases.join(' '), action: { go: p.to } })),
    { id: 'act-resume', group: 'Actions', label: 'Open résumé', hint: 'PDF', keywords: 'resume cv pdf download', action: { open: personalInfo.resumeUrl } },
    { id: 'act-email', group: 'Actions', label: 'Copy email address', hint: personalInfo.email, keywords: 'email contact hire', action: { copy: personalInfo.email } },
    { id: 'act-theme', group: 'Actions', label: 'Switch theme', hint: 'Light or dark', keywords: 'dark light mode colour', action: { theme: 'toggle' } },
    { id: 'act-github', group: 'Actions', label: 'Open GitHub', hint: 'github.com/Weasley18', keywords: 'code source repo', action: { open: personalInfo.github } },
    ...Object.values(skills)
        .flat()
        .map((s) => {
            const n = evidenceFor(s).length;
            return { id: `skill-${s}`, group: 'Skills', label: s, hint: n ? `${n} ${n === 1 ? 'piece' : 'pieces'} of evidence` : 'No evidence yet', keywords: '', action: { go: `/skills?skill=${encodeURIComponent(s)}` }, onSearchOnly: true };
        }),
];

export function searchPalette(query, limit = 9) {
    const q = query.toLowerCase().trim();
    if (!q) return paletteItems.filter((i) => !i.onSearchOnly);
    const score = (i) => {
        const label = i.label.toLowerCase();
        if (label === q) return 0;
        // Skills rank just below pages and projects, so "dock" finds The Docket first
        const skill = i.onSearchOnly ? 1.5 : 0;
        if (label.startsWith(q)) return 1 + skill;
        if (label.split(/[\s/]+/).some((w) => w.startsWith(q))) return 2 + skill;
        if (i.keywords.split(' ').some((w) => w.startsWith(q))) return 3;
        if (label.includes(q) || i.keywords.includes(q)) return 4;
        if (i.hint?.toLowerCase().includes(q)) return 5;
        return 9;
    };
    return paletteItems
        .map((i) => ({ i, s: score(i) }))
        .filter((x) => x.s < 9)
        .sort((a, b) => a.s - b.s)
        .slice(0, limit)
        .map((x) => x.i);
}
