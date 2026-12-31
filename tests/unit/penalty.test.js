import { expect, test } from 'vitest';
import { GOAL, ringAt, takeKick } from '../../src/simulations/penalty/engine';

// A repeatable random source
const seeded = (s) => () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
};
const rate = (aim, ring, result) => {
    const rnd = seeded(7);
    let n = 0;
    for (let i = 0; i < 4000; i += 1) if (takeKick(aim, ring, rnd).result === result) n += 1;
    return n / 4000;
};

const corner = { x: GOAL.right - 26, y: GOAL.top + 30 };
const middle = { x: 400, y: 230 };

test('a patient corner beats a rushed one', () => {
    expect(rate(corner, 9, 'goal')).toBeGreaterThan(rate(corner, 39, 'goal'));
});
test('straight at the keeper is usually saved', () => {
    expect(rate(middle, 12, 'saved')).toBeGreaterThan(0.6);
});
test('it is neither trivial nor hopeless', () => {
    const good = rate({ x: 540, y: 170 }, 14, 'goal');
    expect(good).toBeGreaterThan(0.25);
    expect(good).toBeLessThan(0.9);
});
test('aiming outside the posts misses', () => {
    expect(rate({ x: GOAL.right + 24, y: 200 }, 9, 'wide')).toBe(1);
});
test('the ring always has a sensible size', () => {
    for (let t = 0; t < 10; t += 0.1) {
        expect(ringAt(t)).toBeGreaterThan(8);
        expect(ringAt(t)).toBeLessThan(40);
    }
});
