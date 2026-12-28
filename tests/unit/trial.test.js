import { describe, expect, test } from 'vitest';
import { exhibits, MAX_QUESTIONS, openings, questions, speeches, verdicts } from '../../src/data/trial';
import { evidenceById } from '../../src/data/evidence';
import { initial, reduce, SCRIPT_LENGTH, seenExhibits, transcript } from '../../src/lib/trial';

const run = (...events) => events.reduce((s, e) => reduce(s, typeof e === 'string' ? { type: e } : e), initial);
const words = (s) => s.split(/\s+/).length;

describe('the script', () => {
    const lines = [...speeches, ...questions.map((q) => ({ text: q.a, ...q }))];
    test('three exchanges, eight questions', () => {
        expect(speeches.map((s) => s.by)).toEqual(['prosecution', 'defence', 'prosecution', 'defence', 'prosecution', 'defence']);
        expect(questions).toHaveLength(8);
    });
    test('no speech runs past 45 words', () => {
        [...openings, ...lines].forEach((l) => expect(words(l.text), l.text).toBeLessThanOrEqual(45));
    });
    test('every factual line cites real evidence', () => {
        lines.forEach((l) => {
            expect(l.cites.length, l.text).toBeGreaterThan(0);
            l.cites.forEach((id) => expect(evidenceById[id], id).toBeDefined());
        });
    });
    test('every exhibit exists and is used', () => {
        const used = new Set(lines.map((l) => l.exhibit).filter(Boolean));
        expect([...used].sort()).toEqual(Object.keys(exhibits).sort());
        Object.values(exhibits).forEach((x) => expect(evidenceById[x.evidence]).toBeDefined());
    });
});

describe('the trial', () => {
    test('can be clicked through from charge to vote', () => {
        const s = run(...Array(SCRIPT_LENGTH + 2).fill('next'));
        expect(s.phase).toBe('vote');
    });
    test('allows three questions and ignores repeats', () => {
        const ask = (id) => ({ type: 'ask', id });
        const s = run('next', 'skip', ask('team'), ask('team'), ask('llm'), ask('weak'), ask('fast'));
        expect(s.asked).toEqual(['team', 'llm', 'weak']);
        expect(s.asked).toHaveLength(MAX_QUESTIONS);
        expect(seenExhibits(s)).toEqual(['A', 'B', 'C', 'E']);
    });
    test('all three verdicts are reachable and lead somewhere', () => {
        Object.keys(verdicts).forEach((v) => {
            const s = run('next', 'skip', 'next', { type: 'vote', verdict: v });
            expect(s).toMatchObject({ phase: 'verdict', verdict: v });
            expect(['email', 'fit']).toContain(verdicts[v].cta);
        });
    });
    test('back undoes one step at a time, all the way to the start', () => {
        let s = run('next', 'skip', { type: 'ask', id: 'team' }, 'next', { type: 'vote', verdict: 'hung' });
        for (let i = 0; i < SCRIPT_LENGTH + 5; i += 1) s = reduce(s, { type: 'back' });
        expect(s).toEqual(initial);
    });
    test('nobody can vote early', () => {
        expect(run('next', { type: 'vote', verdict: 'ready' }).phase).toBe('debate');
    });
    test('the transcript holds everything said', () => {
        expect(transcript(run('next', 'skip', { type: 'ask', id: 'team' }))).toHaveLength(SCRIPT_LENGTH + 2);
    });
});
