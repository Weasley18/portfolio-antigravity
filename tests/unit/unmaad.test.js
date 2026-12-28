import { describe, expect, test } from 'vitest';
import { season } from '../../src/simulations/unmaad/season';
import { answers } from '../../src/simulations/unmaad/answers';
import { base, lakh, plan, stretch } from '../../src/simulations/unmaad/plan';

const on = (date) => season.find((d) => d.date === date);

describe('the season', () => {
    // The checkpoints published in the Unmaad README
    test('matches the published checkpoints', () => {
        expect(on('2025-02-15')).toMatchObject({ qualified: 24, confirmed: 2, goal: 20, open: 17, openValue: 1155, value: 170 });
        expect(on('2025-03-15')).toMatchObject({ qualified: 55, confirmed: 17, goal: 28, open: 30, openValue: 1890, value: 1505 });
        expect(on('2025-03-20')).toMatchObject({ qualified: 58, confirmed: 19, goal: 28, open: 31, openValue: 2020, value: 1660, stalled: 19, left: 23 });
        expect(on('2025-04-11')).toMatchObject({ qualified: 60, confirmed: 24, goal: 28, open: 26, openValue: 1440, value: 2240, warm: 24, cold: 0, leaked: 18 });
    });
    test('the cold deal is there in March and gone after the 20th', () => {
        expect(on('2025-03-10').cold).toBe(1);
        expect(on('2025-03-20').cold).toBe(0);
    });
    test('warm and cold add up to the confirmed deals', () => {
        season.forEach((d) => expect(d.warm + d.cold, d.date).toBe(d.confirmed));
    });
});

test('the plan matches the published base and stretch cases', () => {
    expect(lakh(plan(base).collected)).toBe('₹24.8L');
    expect(lakh(plan(stretch).collected)).toBe('₹51.6L');
    expect(plan(base).streams.map((s) => lakh(s.cash))).toEqual(['₹9.0L', '₹12.5L', '₹6.0L', '₹0.0L', '₹0.0L']);
});

test('the copilot answers agree with the season', () => {
    const behind = answers.find((a) => a.id === 'behind').a;
    const d = on('2025-03-20');
    [`${d.confirmed} of ${d.goal}`, `${d.left} days left`, `${d.stalled} stalled deals`, `${d.leaked} qualified brands`].forEach((t) => expect(behind).toContain(t));
    expect(answers.filter((a) => a.missing)).toHaveLength(2);
});
