import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// pages.spec.js scans every page as it loads. These are the states behind a click.
const states = {
    'fit results': async (page) => {
        await page.goto('/fit');
        await page.getByRole('button', { name: 'AI platform intern' }).click();
        await page.getByRole('heading', { name: /^Evidence for/ }).waitFor();
    },
    'trial questions': async (page) => {
        await page.goto('/trial');
        await page.getByRole('button', { name: /Open the court/ }).click();
        await page.getByRole('button', { name: /Skip to the questions/ }).click();
        await page.getByRole('button', { name: /Does he trust AI too much/ }).click();
    },
    'command palette': async (page) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');
        await page.keyboard.press('Control+k');
        await page.getByRole('combobox').fill('re');
    },
    'a key and the terminal': async (page) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');
        await page.getByRole('button', { name: /^V\s+Vaani/ }).click();
        await page.getByRole('button', { name: 'Open Vaani' }).waitFor();
        await page.getByRole('button', { name: /^\/\s+Type/ }).click();
        await page.getByRole('log').waitFor();
    },
    'Vaani with the line cut': async (page) => {
        await page.goto('/work/vaani#try-it');
        await page.getByRole('button', { name: 'Drop my network' }).click();
        await page.getByRole('button', { name: /Bring it back/ }).waitFor();
        await page.getByRole('button', { name: 'Pause' }).click();
    },
    'Unmaad, any day': async (page) => {
        await page.goto('/work/unmaad#try-it');
        await page.getByRole('button', { name: '10 Mar' }).click();
        await page.getByText('One cold deal counts as confirmed').waitFor();
    },
    'broken service': async (page) => {
        await page.goto('/work/hirelens#architecture');
        await page.getByRole('button', { name: /^Break FastAPI/ }).click();
        await page.getByRole('button', { name: 'LLM returns a 503' }).click();
        await page.getByText('A clean failure').waitFor();
    },
    'FinSaathi answer': async (page) => {
        await page.goto('/work/finsaathi#try-it');
        await page.getByRole('tab', { name: /Ask a question/ }).click();
        await page.getByRole('button', { name: 'Ask', exact: true }).click();
        await page.getByText('Pick a sentence').waitFor();
    },
};

for (const [name, open] of Object.entries(states)) {
    test(`${name} is accessible`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await open(page);
        for (const theme of ['light', 'dark']) {
            await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
            await page.waitForTimeout(250);
            const { violations } = await new AxeBuilder({ page }).exclude('iframe').analyze();
            const serious = violations.filter((v) => ['serious', 'critical'].includes(v.impact));
            expect(serious.map((v) => `${theme}: ${v.id} on ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        }
    });
}
