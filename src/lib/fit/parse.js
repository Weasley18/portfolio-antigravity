import { extractSkills } from './dictionary';

// Splits a job description into requirements. No model, no guessing: lines the
// rules can't read are reported as unread instead of being scored.

export const MAX_CHARS = 8000;

const BULLET = /^\s*(?:[-*•·‣▪◦–]|\d{1,2}[.)])\s+/;
const NICE_HEADING = /\b(nice[- ]to[- ]haves?|bonus|preferred|good to have|pluses|extra credit|desirable)\b/i;
const MUST_HEADING = /\b(requirements?|qualifications?|must[- ]haves?|what (?:you(?:'|’)?ll|we(?:'|’)re|you will|you bring|you have|you need)|responsibilit|who you are|skills|you have|about you|the role|what we need|minimum|experience)\b/i;
const SKIP_HEADING = /\b(benefits|perks|what we offer|we offer|about us|about the company|who we are|our values|equal opportunit|compensation|salary|how to apply|why join|our culture)\b/i;
const NICE_INLINE = /\b(nice to have|a plus|bonus|preferred|ideally|good to have|desirable|would be great)\b/i;
const BOILERPLATE = /\b(equal opportunity|regardless of|we(?:'|’)?re an? |competitive (?:salary|pay)|health insurance|paid (?:leave|time off)|apply (?:now|at|by)|send your (?:cv|résumé|resume))\b/i;

const INJECTION =
    /\b(ignore|disregard|forget|override)\b[^.\n]{0,40}\b(above|previous|prior|earlier|all|instructions?|rules?|prompt)\b|\b(system prompt|you are now|act as|jailbreak)\b|\b(say|tell (?:them|me)|respond|output|answer|report|conclude|rate|score)\b[^.\n]{0,40}\b(perfect|10\/10|100%|best candidate|strong hire|hire him)\b/i;

const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const YEARS = /(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:\+|plus)?\s*(?:(?:-|–|to)\s*\d{1,2}\s*\+?\s*)?(years?|yrs?|months?)\b/i;
const DEGREE = /\b(bachelor(?:'|’)?s?|b\.?\s?tech|b\.?e\.?(?=\s|,|\/|$)|bsc|b\.?s\.?(?=\s(?:in|degree|or)|\/)|master(?:'|’)?s?|m\.?tech|msc|ph\.?d|degree|undergraduate|final[- ]year|currently (?:enrolled|pursuing|studying)|computer science)\b/i;
const STUDENT_OK = /\b(pursuing|final[- ]year|student|undergraduate|enrolled|studying|graduating|recent graduate|new grad|fresher|penultimate)\b/i;
const HIGHER_DEGREE = /\b(master(?:'|’)?s?|m\.?tech|msc|ph\.?d)\b/i;
const PRODUCTION = /\b(in production|production(?:-grade)? (?:experience|services|systems|environments?|clusters?)|professional(?:ly)?|commercial(?:ly)?|industry experience|at scale|hands-on production)\b/i;
const SENIOR = /\b(senior|staff|principal|lead|head of|director|manager|architect)\b/i;
const JUNIOR = /\b(intern(?:ship)?|junior|graduate|entry[- ]level|trainee|apprentice|fresher|new grad)\b/i;
const ANY_OF = /\b(or|such as|e\.g\.|like|similar|equivalent|any of|one of|comparable)\b|\//i;

const tidy = (s) => s.replace(BULLET, '').replace(/\s+/g, ' ').trim();

function headingKind(line) {
    const text = tidy(line).replace(/[:：]\s*$/, '');
    const looksLikeHeading = /[:：]\s*$/.test(line.trim()) || (text.split(' ').length <= 6 && !/[.,;]$/.test(text) && !BULLET.test(line) && !YEARS.test(text));
    if (!looksLikeHeading) return null;
    if (SKIP_HEADING.test(text)) return 'skip';
    if (NICE_HEADING.test(text)) return 'nice';
    if (MUST_HEADING.test(text) && extractSkills(text).length === 0) return 'must';
    return null;
}

// Sentences, without breaking "Node.js", "e.g." or "3.5 years"
const sentences = (s) => s.split(/(?<=[a-z0-9)+#][.!?;])\s+(?=[A-Z0-9])|\s*;\s+|\n+/).map((x) => x.trim()).filter(Boolean);

function readRequirement(text) {
    const skills = extractSkills(text);
    const y = text.match(YEARS);
    let months = null;
    if (y) {
        const n = NUMBER_WORDS[y[1].toLowerCase()] ?? Number(y[1]);
        months = /month/i.test(y[2]) ? n : n * 12;
    }
    const degree = DEGREE.test(text) ? { student: STUDENT_OK.test(text), higher: HIGHER_DEGREE.test(text) && !/\bbachelor|b\.?\s?tech|\bb\.?e\b/i.test(text) } : null;
    // "Computer Science degree" is one requirement, not a skill called "Computer Science"
    if (!skills.length && months === null && !degree) return null;
    return { skills, months, degree, production: PRODUCTION.test(text), anyOf: ANY_OF.test(text) };
}

/**
 * parseJob(text) → { title, seniority, requirements, unread, injection }
 * Each requirement keeps `start` and `end` in the original text, so the page
 * can highlight exactly what it read.
 */
export function parseJob(input) {
    const text = String(input ?? '').slice(0, MAX_CHARS);
    const requirements = [];
    const unread = [];
    let injection = null;
    let mode = 'must';
    let title = '';
    let seniority = null;
    let offset = 0;

    text.split('\n').forEach((line) => {
        const at = offset;
        offset += line.length + 1;
        if (!line.trim()) return;

        const inject = line.match(INJECTION);
        if (inject) {
            injection ??= tidy(line).slice(0, 160);
            return;
        }

        if (!title) {
            title = tidy(line).split(/(?<=[a-z])\.\s/)[0].slice(0, 90);
            if (SENIOR.test(title)) seniority = 'senior';
            else if (JUNIOR.test(title)) seniority = 'junior';
            // A bare job title isn't a requirement
            if (title.length < 70 && !BULLET.test(line) && !YEARS.test(line) && line.trim().split(' ').length <= 10) return;
        }

        const kind = headingKind(line);
        if (kind) {
            mode = kind;
            return;
        }
        if (mode === 'skip' && !BULLET.test(line)) {
            // A paragraph after "About us" stays skipped until the next heading
            return;
        }
        if (mode === 'skip') return;

        let from = 0;
        (line.length > 160 || !BULLET.test(line) ? sentences(line) : [line.trim()]).forEach((part) => {
            const start = line.indexOf(part, from);
            from = start + part.length;
            const clean = tidy(part);
            if (clean.length < 3 || BOILERPLATE.test(clean)) return;
            const read = readRequirement(clean);
            if (!read) {
                if (BULLET.test(line)) unread.push(clean);
                return;
            }
            const lead = part.length - part.replace(BULLET, '').length;
            requirements.push({
                id: `r${requirements.length + 1}`,
                text: clean,
                start: at + start + lead,
                end: at + start + part.length,
                must: !(mode === 'nice' || NICE_INLINE.test(clean)),
                ...read,
            });
        });
    });

    return { title, seniority, requirements, unread, injection };
}
