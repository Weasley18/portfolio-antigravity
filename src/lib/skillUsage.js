import { skills } from '../data/skills';
import { evidence } from '../data/evidence';
import { caseStudies } from '../data/caseStudies';

const ROLE_TITLE = {
    firedesk: 'Software Engineering Intern, Firedesk',
    'iit-roorkee': 'Summer Research Intern, IIT Roorkee',
    freelance: 'Freelance Web Developer',
};
const KIND = { work: 'Experience', project: 'Case study', contest: 'Contest', coursework: 'Coursework' };

// One entry per place, however many claims that place backs up
const place = ({ level, source, claim }) => {
    const [path, hash] = source.path.split('#');
    const slug = path.match(/^\/work\/(.+)$/)?.[1];
    const title = slug ? caseStudies[slug].title : (ROLE_TITLE[hash] ?? source.label);
    return { key: slug ?? `${path}#${hash}`, title, to: source.path, kind: KIND[level], claims: [claim] };
};

/** Every skill on the skills page, with the places that prove it. */
export const allSkills = Object.entries(skills).flatMap(([category, names]) =>
    names.map((name) => {
        const usedIn = new Map();
        evidence
            .filter((e) => e.skills.includes(name) && e.level !== 'coursework')
            .forEach((e) => {
                const p = place(e);
                if (usedIn.has(p.key)) usedIn.get(p.key).claims.push(e.claim);
                else usedIn.set(p.key, p);
            });
        return { name, category, usedIn: [...usedIn.values()] };
    }),
);

export const provenSkills = allSkills.filter((s) => s.usedIn.length > 0);
export const unprovenSkills = allSkills.filter((s) => s.usedIn.length === 0);
