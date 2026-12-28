import { describe, expect, test } from 'vitest';
import { evidence, EXTRA_SKILLS } from '../../src/data/evidence';
import { skills } from '../../src/data/skills';
import { allSkills } from '../../src/lib/skillUsage';
import before from './skills-before.json';

const known = new Set([...Object.values(skills).flat(), ...EXTRA_SKILLS]);

describe('evidence', () => {
    test('ids are unique', () => {
        expect(new Set(evidence.map((e) => e.id)).size).toBe(evidence.length);
    });
    test('only uses known skill names', () => {
        const unknown = evidence.flatMap((e) => e.skills.filter((s) => !known.has(s)).map((s) => `${e.id}: ${s}`));
        expect(unknown).toEqual([]);
    });
    test('work level is only for employers, the lab and clients', () => {
        evidence.filter((e) => e.level === 'work').forEach((e) => expect(e.source.path).toMatch(/^\/experience#(firedesk|iit-roorkee|freelance)$/));
    });
    test('copy has no em dashes', () => {
        evidence.forEach((e) => expect(`${e.claim}${e.ask ?? ''}`).not.toContain('—'));
    });
    // skills-before.json is what the old text search found
    test('no skill lost a place it had before', () => {
        const lost = [];
        allSkills.forEach((s) => {
            const keys = s.usedIn.map((u) => u.key).join(' ');
            (before[s.name] ?? []).forEach((old) => {
                const key = old.includes('Firedesk') ? 'firedesk' : old.includes('Roorkee') ? 'iit-roorkee' : old.includes('Independent') ? 'freelance' : old;
                if (!keys.includes(key)) lost.push(`${s.name}: ${key}`);
            });
        });
        expect(lost).toEqual([]);
    });
});
