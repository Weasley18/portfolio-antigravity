import { expect, test } from 'vitest';
import { shortForm } from '../../src/lib/shortForm';
import { caseStudies } from '../../src/data/caseStudies';

test('nothing is lost when a paragraph is split', () => {
    Object.values(caseStudies).forEach((cs) =>
        cs.approach.forEach(({ body }) => {
            const [head, rest] = shortForm(body);
            expect(`${head}${rest ? ` ${rest}` : ''}`).toBe(body);
            expect(head.length).toBeGreaterThan(40);
        }),
    );
});
test('names with dots do not end a sentence', () => {
    expect(shortForm('Built with Node.js and TypeScript over several long weeks of work. Then more.')[0]).toMatch(/weeks of work\.$/);
});
