import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { caseStudies } from '../../src/data/caseStudies';
import { evidence } from '../../src/data/evidence';
import { failures } from '../../src/data/failures';
import { projects } from '../../src/data/projects';
import { candidates, consistencyIssues, job } from '../../src/simulations/hirelens/data';

// What the FinSaathi repo says, checked at commit 5e095d0: 28 models in
// backend/prisma/schema.prisma, Redis only in services/translation.ts, no
// BullMQ, function calling over 12 tools rather than MCP, and 12 languages of
// which one is English.
describe('FinSaathi says what its repo says', () => {
    const copy = JSON.stringify([caseStudies.finsaathi, projects.find((p) => p.slug === 'finsaathi'), evidence.filter((e) => e.id.startsWith('finsaathi')), failures.finsaathi]);
    test('28 models, everywhere', () => {
        expect(caseStudies.finsaathi.results[0].value).toBe('28');
        expect(copy).not.toMatch(/27[- ](model|prisma)/i);
    });
    test('no queue, no MCP, and English is not an Indian language', () => {
        expect(copy).not.toMatch(/bullmq|\bmcp\b|background jobs|12 indian/i);
    });
    test('failures point at parts that are in the diagram', () => {
        const parts = caseStudies.finsaathi.exploded.tiers.flat().map((p) => p.id);
        Object.entries(failures.finsaathi).forEach(([id, list]) => [id, ...list.flatMap((f) => f.steps.map((s) => s.at))].forEach((at) => expect(parts).toContain(at)));
    });
});

describe('the HireLens simulation', () => {
    const schema = { verdict: 240, note: 240, strength: 120 };
    test('starts with my own resume, and says the assessment is scripted', () => {
        expect(candidates[0]).toMatchObject({ id: 'harsh', name: 'Harsh' });
        expect(candidates[0].evalCase).toMatch(/scripted/i);
        expect(JSON.stringify(candidates)).not.toMatch(/ronak/i);
    });
    test('every citation exists, and every answer fits the real schema and rule', () => {
        const jd = job.lines.map((l) => l.id);
        candidates.forEach(({ id, lines, analysis: a }) => {
            const own = lines.map((l) => l.id);
            [...a.gaps, ...a.strengths, ...a.interviewQuestions].forEach(({ cites }) => {
                cites.jd.forEach((c) => expect(jd, id).toContain(c));
                cites.resume.forEach((c) => expect(own, id).toContain(c));
            });
            expect(a.verdict.length, id).toBeLessThanOrEqual(schema.verdict);
            a.gaps.forEach((g) => expect(g.note.length, id).toBeLessThanOrEqual(schema.note));
            a.strengths.forEach((s) => expect(s.text.length, id).toBeLessThanOrEqual(schema.strength));
            expect(consistencyIssues(a).issues, id).toEqual([]);
        });
    });
    test('my score is in the band the rubric gives a weakly shown core requirement', () => {
        const { fitScore, gaps } = candidates[0].analysis;
        expect(gaps.some((g) => g.severity === 'severe')).toBe(true);
        expect(fitScore).toBeGreaterThanOrEqual(40);
        expect(fitScore).toBeLessThanOrEqual(64);
    });
    test('no em dashes in what visitors read', () => {
        const page = readFileSync('src/simulations/HireLensSim.jsx', 'utf8');
        expect(`${JSON.stringify(candidates)}${page}`).not.toContain('—');
    });
});
