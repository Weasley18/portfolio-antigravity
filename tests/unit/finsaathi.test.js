import { describe, expect, test } from 'vitest';
import { readSms } from '../../src/simulations/finsaathi/parseSms';
import { answer, isolationForest, meanPlusTwoSigma, messages, toolCalls, transactions } from '../../src/simulations/finsaathi/data';

const read = (id) => readSms(messages.find((m) => m.id === id).text);

describe('SMS rules', () => {
    test('each sample does what its label says', () => {
        expect(read('debit')).toMatchObject({ outcome: 'parsed', fields: { type: 'EXPENSE', amount: 649, merchant: 'STREAMLY', account: 'XX4821', balance: 29242, confidence: 0.9 } });
        expect(read('credit')).toMatchObject({ outcome: 'parsed', fields: { type: 'INCOME', amount: 52000, merchant: 'ACME PVT LTD' } });
        expect(read('both')).toMatchObject({ outcome: 'parsed', fields: { type: 'EXPENSE', amount: 1150, merchant: 'RIVERSIDE GRILL', confidence: 0.85 } });
        expect(read('otp').outcome).toBe('rejected');
        expect(read('odd').outcome).toBe('fallback');
    });
    test('anything typed is safe', () => {
        ['', '   ', '(((', 'Rs', 'debited'.repeat(200)].forEach((s) => expect(() => readSms(s)).not.toThrow());
    });
});

describe('anomalies', () => {
    test('the fallback misses what the model catches', () => {
        const flagged = meanPlusTwoSigma(transactions).flatMap((c) => c.flagged.map((t) => t.amount));
        expect(flagged).toEqual([1150]);
        expect(isolationForest.flagged).toEqual([8499]);
    });
});

test('the answer adds up', () => {
    const all = answer.map((a) => a.text).join(' ');
    expect(all).toContain('₹22,109');
    expect(all).toContain('₹29,891'); // 52,000 - 22,109
    expect(all).toContain('₹10,109'); // 40,000 - 29,891
    expect(all).toContain('₹31,891'); // 42,000 - 10,109
    expect(all).toContain('₹4,499'); // 8,499 - 4,000
    answer.forEach((a) => a.uses.forEach((u) => expect(toolCalls.some((t) => t.id === u)).toBe(true)));
});
