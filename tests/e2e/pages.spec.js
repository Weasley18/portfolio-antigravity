import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/harshringsia\.me([^<]*)</g)].map((m) => m[1] || '/').concat('/play');

for (const route of routes) {
    test(`${route} loads cleanly and is accessible`, async ({ page }) => {
        const problems = [];
        page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
        page.on('pageerror', (e) => problems.push(e.message));
        const response = await page.goto(route);
        expect(response.status()).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        await page.waitForLoadState('networkidle');

        // Nothing wider than the screen
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(extra).toBeLessThanOrEqual(0);

        for (const theme of ['light', 'dark']) {
            await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
            await page.waitForTimeout(250); // colour transitions
            const { violations } = await new AxeBuilder({ page }).exclude('iframe').analyze();
            const serious = violations.filter((v) => ['serious', 'critical'].includes(v.impact));
            expect(serious.map((v) => `${theme}: ${v.id} on ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        }
        expect(problems).toEqual([]);
    });
}

test('an unknown address gets the 404 page, a 404 status and a way out', async ({ page }) => {
    const response = await page.goto('/work/not-a-project');
    expect(response.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('doesn');
    await page.getByRole('link', { name: 'See the work' }).click();
    await expect(page).toHaveURL('/work');
});
