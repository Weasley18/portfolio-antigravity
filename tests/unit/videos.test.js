import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { videos } from '../../src/data/videos';
import { caseStudies } from '../../src/data/caseStudies';
import { embedUrl } from '../../src/lib/embedUrl';

describe('videos', () => {
    it.each(Object.entries(videos))('%s has a thumbnail and a player', (slug, video) => {
        expect(existsSync(`public/videos/${video.poster}`)).toBe(true);
        expect(embedUrl(video.link)).toMatch(/^https:\/\/(drive\.google\.com|www\.youtube-nocookie\.com)\//);
        expect(caseStudies[slug].video).toBe(video);
    });

    it('never offers a video as a live demo', () => {
        for (const { links } of Object.values(caseStudies)) expect(links.demo ?? '').not.toMatch(/youtu|drive\.google/);
    });
});

describe('copy', () => {
    it('spells resume without accents', () => {
        const files = readdirSync('src', { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !f.endsWith('parse.js')); // the job reader accepts both spellings
        expect(files.filter((f) => /r[ée]sum[é]/i.test(readFileSync(`src/${f}`, 'utf8')))).toEqual([]);
    });
});
