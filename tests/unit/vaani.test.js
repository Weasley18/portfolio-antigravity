import { describe, expect, test } from 'vitest';
import { KEEP, LENGTH, cut, done, initial, restore, script, tick, waiting } from '../../src/simulations/vaani/line';
import { specimens } from '../../src/simulations/vaani/specimens';

const run = (state, seconds) => Array.from({ length: seconds }).reduce(tick, state);
const finish = (state) => run(state, LENGTH + 30);
const words = (state) => state.items.filter((i) => i.text).map((i) => i.text).join(' ');
const everything = script.map((l) => l.words.join(' ')).join(' ');

describe('cutting the line', () => {
    test('an unbroken recording is saved in full', () => {
        const end = finish(initial);
        expect(done(end)).toBe(true);
        expect(words(end)).toBe(everything);
    });
    test.each(['browser', 'server', 'sarvam'])('a short %s failure loses nothing and repeats nothing', (where) => {
        for (const at of [3, 12, 40]) {
            const end = finish(restore(run(cut(run(initial, at), where), 30)));
            expect(words(end)).toBe(everything);
            expect(end.items.some((i) => i.gap)).toBe(false);
        }
    });
    test('more than a minute leaves a gap with its times, and the rest is kept', () => {
        const down = run(cut(run(initial, 10), 'browser'), 80);
        expect(waiting(down)).toBeLessThanOrEqual(KEEP);
        const back = restore(down);
        const [gap] = back.items.filter((i) => i.gap);
        expect(gap.gap).toEqual([8, 30]);
        const end = finish(back);
        expect(done(end)).toBe(true);
        expect(end.items.filter((i) => i.gap)).toHaveLength(1);
        expect(everything.endsWith(words({ items: end.items.slice(2) }))).toBe(true);
    });
    test('restoring a line that is not cut changes nothing', () => {
        const s = run(initial, 5);
        expect(restore(s)).toBe(s);
    });
});

test('every language has all five versions', () => {
    specimens.forEach((s) => ['codemix', 'transcribe', 'translit', 'translate', 'verbatim'].forEach((m) => expect(s[m], `${s.id} ${m}`).toBeTruthy()));
});
