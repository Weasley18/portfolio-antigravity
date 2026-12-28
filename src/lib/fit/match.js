import { evidence, evidenceFor, evidenceById } from '../../data/evidence';
import { parseJob } from './parse';

// Turns requirements into one of three results: evidence, partial or none.
// The rules lean against me on purpose. A candidate who scores himself isn't
// credible, so there is no score, only counts and links.

const LONGEST_ROLE_MONTHS = 10; // Firedesk, Sep 2025 to Jun 2026
const years = (m) => (m % 12 === 0 && m >= 12 ? `${m / 12}+ ${m === 12 ? 'year' : 'years'}` : `${m} months`);
// "no penetration testing", but "no Kafka": proper names keep their capitals
const COMMON = /^(Message queues|Testing|Performance|Machine learning|Anomaly detection|Graph algorithms|Schema design|Application security|Supply-chain security|Real-time systems|Component library|Penetration testing|Compliance frameworks|People management|Native app tooling|On-call|Embedded|Blockchain|Client work|Teaching|Pitching|Sharding|Replication|Load Balancing|Multithreading|Microservices|Operating Systems)$/;
const say = (skill) => (COMMON.test(skill) ? skill.toLowerCase() : skill === 'RESTful APIs' ? 'REST APIs' : skill);
const list = (xs) => (xs.length < 2 ? (xs[0] ?? '') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

function readSkill({ skill, mine, near }) {
    const found = mine ? evidenceFor(skill) : [];
    const name = say(skill);
    const shown = found.filter((e) => e.level !== 'coursework');
    if (shown.length) return { skill, state: 'evidence', work: shown.some((e) => e.level === 'work'), found: shown };
    if (found.length) return { skill, state: 'partial', why: `coursework only for ${name}`, found };
    const close = near ? evidenceFor(near) : [];
    if (close.length) return { skill, state: 'partial', near, why: `no ${name}, but I have used ${say(near)}`, found: close };
    return { skill, state: 'none', why: mine ? `${name} is on my skills page, but nothing here proves it` : `no ${name}`, found: [] };
}

const overlap = (e, names) => e.skills.filter((s) => names.has(s)).length;

function matchDegree({ student, higher }) {
    const found = [evidenceById.degree];
    if (higher) return { state: 'none', note: 'I am finishing a bachelor’s, not a higher degree.', found };
    return student
        ? { state: 'evidence', note: 'I am in the final year of a B.E. in Computer Science (Cyber Security).', found }
        : { state: 'partial', note: 'I am in the final year and graduate in 2027, so the degree is not finished.', found };
}

/** `jobSkills` is every skill the job names, used to prefer evidence that is relevant to the whole role. */
export function matchRequirement(req, jobSkills = new Set(req.skills.map((s) => s.skill))) {
    const read = req.skills.map(readSkill);
    if (!read.length && req.degree) return { ...req, ...matchDegree(req.degree) };
    if (!read.length) {
        // Only a length of experience, with no skill named
        const enough = req.months <= LONGEST_ROLE_MONTHS;
        return {
            ...req,
            state: enough ? 'evidence' : req.months <= 24 ? 'partial' : 'none',
            note: enough ? 'I spent 10 months as a software engineering intern at Firedesk.' : `You ask for ${years(req.months)}. My longest role is a 10-month internship.`,
            found: [evidenceById['firedesk-apis']],
        };
    }

    const has = read.filter((r) => r.state === 'evidence');
    const partial = read.filter((r) => r.state === 'partial');
    const missing = read.filter((r) => r.state === 'none');

    let state;
    if (req.anyOf) state = has.length ? 'evidence' : partial.length ? 'partial' : 'none';
    else if (has.length === read.length) state = 'evidence';
    else state = has.length || partial.length ? 'partial' : 'none';

    const notes = [];
    if (state !== 'evidence') [...missing, ...partial].forEach((r) => notes.push(r.why));

    const work = has.some((r) => r.work);
    if (req.months > LONGEST_ROLE_MONTHS && state !== 'none') {
        // Years of something I have only been near is a no, not a maybe
        state = has.length || req.months <= 24 ? 'partial' : 'none';
        notes.unshift(`you ask for ${years(req.months)}, and my longest role is a 10-month internship`);
    }
    if ((req.production || req.months !== null) && has.length && !work) {
        if (state === 'evidence') state = 'partial';
        notes.push(`I used ${list(has.map((r) => say(r.skill)))} in projects, not on the job`);
    }

    // Best first: covers this line, then fits the rest of the job, then work over projects
    const wanted = new Set(read.flatMap((r) => [r.skill, r.near].filter(Boolean)));
    const score = (e) => overlap(e, wanted) * 2 + (e.skills.includes(read[0].skill) ? 1 : 0) + overlap(e, jobSkills) * 0.5 + (e.level === 'work' ? 1.25 : 0) + (e.metric ? 0.25 : 0);
    // Then cover the skills the first pick left out
    const pool = [...new Set(read.flatMap((r) => r.found))];
    const found = [];
    const uncovered = new Set(wanted);
    while (pool.length && found.length < 3) {
        pool.sort((a, b) => overlap(b, uncovered) * 4 + score(b) - (overlap(a, uncovered) * 4 + score(a)));
        const next = pool.shift();
        next.skills.forEach((x) => uncovered.delete(x));
        found.push(next);
    }
    const note = notes.length ? `${notes.join('; ').replace(/^./, (c) => c.toUpperCase())}.` : '';
    return { ...req, state, note, found: state === 'none' ? [] : found, missing: [...missing, ...partial.filter((p) => p.near)].map((r) => r.skill) };
}

const GAP_QUESTION = (skill, near) =>
    near ? `You have used ${say(near)} but not ${say(skill)}. What carries over, and what would catch you out?` : `Nothing on your site shows ${say(skill)}. How would you get useful with it in your first month?`;

/** The whole check: parse, match, summarise. Returns null for unreadable input. */
export function checkFit(text) {
    const job = parseJob(text);
    const jobSkills = new Set(job.requirements.flatMap((r) => r.skills.map((s) => s.skill)));
    const results = job.requirements.map((r) => matchRequirement(r, jobSkills));
    if (job.seniority === 'senior') {
        results.unshift({ id: 'seniority', text: job.title, state: 'none', must: true, skills: [], found: [], note: 'This reads like a senior or lead role. I am a final-year student.', synthetic: true });
    }

    const count = (s) => results.filter((r) => r.state === s).length;
    const counts = { evidence: count('evidence'), partial: count('partial'), none: count('none'), total: results.length };

    // Strongest links: relevant to the most of this job, at most two from one page
    const backs = new Set(results.filter((r) => r.state === 'evidence').flatMap((r) => r.found));
    const rank = (e) => overlap(e, jobSkills) + (e.level === 'work' ? 1 : 0) + (e.metric ? 0.5 : 0) + (e.ask ? 0.25 : 0);
    const ranked = [...backs].filter((e) => e.id !== 'degree').sort((a, b) => rank(b) - rank(a));
    const pageOf = (e) => e.source.path.split('#')[0];
    const strongest = ranked.filter((e, i) => ranked.slice(0, i).filter((x) => pageOf(x) === pageOf(e)).length < 2).slice(0, 3);

    const gaps = results.filter((r) => r.state === 'none' || (r.state === 'partial' && r.must)).sort((a, b) => Number(b.must) - Number(a.must) || (a.state === 'none' ? -1 : 1) - (b.state === 'none' ? -1 : 1));

    // Two questions about real work, one about a gap
    const questions = [];
    [...strongest, ...ranked].forEach((e) => e.ask && questions.length < 2 && !questions.includes(e.ask) && questions.push(e.ask));
    const gapSkill = results.filter((r) => r.state !== 'evidence').flatMap((r) => r.skills.map(readSkill)).find((r) => r.state !== 'evidence');
    if (gapSkill) questions.push(GAP_QUESTION(gapSkill.skill, gapSkill.near));
    for (const e of evidence) {
        if (questions.length >= 3) break;
        if (e.ask && !questions.includes(e.ask) && ['hirelens-evals', 'secpipe-failclosed', 'docket-seal'].includes(e.id)) questions.push(e.ask);
    }

    return { ...job, results, counts, strongest, gaps, questions, enough: job.requirements.length >= 3 };
}

/** Plain text for the clipboard. */
export function summaryText(fit, site = 'https://harshringsia.me') {
    const { counts } = fit;
    const mark = { evidence: 'Evidence', partial: 'Partial', none: 'No evidence' };
    return [
        `Harsh Ringsia against: ${fit.title || 'your job description'}`,
        `Evidence for ${counts.evidence} of ${counts.total} requirements, partial for ${counts.partial}, none for ${counts.none}.`,
        '',
        ...fit.results.map((r) => `[${mark[r.state]}] ${r.text}${r.note ? `\n    ${r.note}` : ''}${r.found.map((e) => `\n    ${e.claim} ${site}${e.source.path}`).join('')}`),
        '',
        'Worth asking me:',
        ...fit.questions.map((q) => `- ${q}`),
        '',
        `Checked at ${site}/fit`,
    ].join('\n');
}
