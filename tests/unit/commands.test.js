import { describe, expect, test } from 'vitest';
import { COMMANDS, completion, findTarget, runCommand, searchPalette } from '../../src/lib/commands';

const text = (input) => runCommand(input).lines.map((l) => l.text).join('\n');

describe('terminal', () => {
    test('every listed command runs without throwing, with and without arguments', () => {
        COMMANDS.forEach((c) => ['', ' x', ' <script>alert(1)</script>'].forEach((a) => expect(() => runCommand(c.name + a)).not.toThrow()));
    });
    test('help lists every command except the hidden one', () => {
        COMMANDS.forEach((c) => (c.hidden ? expect(text('help')).not.toContain('sudo') : expect(text('help')).toContain(c.name)));
    });
    test('open finds projects and pages', () => {
        expect(runCommand('open secpipe').action).toEqual({ go: '/work/secpipe' });
        expect(runCommand('open docket').action).toEqual({ go: '/work/the-docket' });
        expect(runCommand('open /work').action).toEqual({ go: '/work' });
        expect(runCommand('open nothing-here').action).toBeUndefined();
    });
    test('a project name on its own opens it', () => {
        expect(runCommand('hirelens').action).toEqual({ go: '/work/hirelens' });
    });
    test('why explains the two imperfect numbers', () => {
        expect(text('why 21/24')).toContain('spread 16');
        expect(text('why 13/14')).toContain('#11');
    });
    test('skill shows evidence, or says there is none', () => {
        expect(text('skill redis')).toContain('Redis:');
        expect(text('skill k8s')).toContain('Kubernetes:');
        expect(text('skill mongodb')).toContain('no evidence');
        expect(text('skill cobol')).toContain('no evidence');
    });
    test('sudo hire harsh', () => {
        expect(text('sudo hire harsh')).toContain('Permission granted.');
        expect(text('sudo rm -rf /')).toContain('will be reported');
    });
    test('typos get a suggestion', () => {
        expect(text('hlep')).toContain('help');
        expect(text('asdfghjkl')).toContain('Try help');
    });
    test('completion only offers something real', () => {
        expect(completion('wh')).toBe('oami');
        expect(completion('open sec')).toBe('pipe');
        expect(completion('')).toBe('');
        expect(completion('zzz')).toBe('');
    });
    test('odd input is safe', () => {
        ['', '   ', '((((', '\\', 'open [', '🙂'].forEach((i) => expect(() => runCommand(i)).not.toThrow());
        expect(findTarget('')).toBeNull();
    });
});

describe('palette', () => {
    test('finds pages, projects, skills and actions', () => {
        expect(searchPalette('secpipe')[0].label).toBe('SecPipe');
        expect(searchPalette('redis')[0].label).toBe('Redis');
        expect(searchPalette('cv')[0].label).toBe('Open resume');
        expect(searchPalette('dark')[0].label).toBe('Switch theme');
    });
    test('skills stay out of the empty list', () => {
        expect(searchPalette('').some((i) => i.group === 'Skills')).toBe(false);
    });
});
