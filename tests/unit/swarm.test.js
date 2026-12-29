import { describe, expect, test } from 'vitest';
import { caseStudies } from '../../src/data/caseStudies';
import { projects } from '../../src/data/projects';
import { tallies } from '../../src/data/tallies';
import { runCommand } from '../../src/lib/commands';
import { shapes, tally } from '../../src/lib/swarm/shapes';

const squares = (shape, tone) => shape.ops.filter((op) => op.tone === tone).reduce((n, op) => n + op.d.match(/M/g).length, 0);
const count = (slug) => ({ all: squares(tallies[slug].shape) + squares(tallies[slug].shape, 'mark') + squares(tallies[slug].shape, 'pale'), pink: squares(tallies[slug].shape, 'mark') });

describe('counted in squares', () => {
    const { hirelens, vaani, secpipe, unmaad, finsaathi } = caseStudies;
    const value = (study, i) => study.results[i].value;

    test('HireLens: the pink ones are the cases that did not pass', () => {
        const [passed, all] = value(hirelens, 0).split('/').map(Number);
        expect(count('hirelens')).toEqual({ all, pink: all - passed });
    });
    test('Vaani: the pink ones are the stated error rate', () => {
        const words = Number(vaani.results[0].label.match(/(\d+) words/)[1]);
        const { all, pink } = count('vaani');
        expect(all).toBe(words);
        expect(`${((pink / all) * 100).toFixed(1)}%`).toBe(value(vaani, 0));
    });
    test('SecPipe: the pink one is the flaw that got past', () => {
        const [caught, planted] = value(secpipe, 1).split('/').map(Number);
        expect(count('secpipe')).toEqual({ all: planted, pink: planted - caught });
    });
    test('Unmaad: warm attempts, cold attempts and deals', () => {
        const [warm, cold] = unmaad.results[0].label.match(/\d+/g).map(Number);
        const deals = Number(value(unmaad, 0).split(' ')[0]);
        expect(count('unmaad')).toEqual({ all: warm + cold, pink: deals });
        expect(tallies.unmaad.text).toContain('sample data');
    });
    test('The Docket, FinSaathi and Para Football match their pages', () => {
        expect(count('the-docket').all).toBe(Number(value(caseStudies['the-docket'], 0)));
        expect(count('finsaathi').all).toBe(Number(value(finsaathi, 1)));
        expect(count('para-football').all).toBe(parseInt(value(caseStudies['para-football'], 0), 10));
    });
    test('scattered squares are all different ones', () => {
        for (let hot = 1; hot < 40; hot++) expect(squares(tally('t', [{ n: 230, hot, scatter: true }], 7), 'mark')).toBe(hot);
    });
});

describe('shapes', () => {
    test('every main project has one', () => {
        projects.filter((p) => p.isFlagship).forEach((p) => expect(shapes[p.slug]?.ops.length, p.slug).toBeGreaterThan(0));
    });
    test('the terminal can ask for a word, and keeps it short', () => {
        expect(runCommand('spell harsh').say).toBe('HARSH');
        expect(runCommand('spell something very long').say).toHaveLength(9);
        expect(runCommand('spell').say).toBeUndefined();
        expect(runCommand('why 21/24').say).toBe('21/24');
    });
});
