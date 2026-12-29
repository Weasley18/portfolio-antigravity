import { expect, test } from '@playwright/test';

test('terminal chips run commands without opening the keyboard', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'touch only');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'why 21/24' }).tap();
    await expect(page.getByRole('log')).toContainText('flagged');
    await expect(page.getByRole('textbox', { name: /Terminal/ })).not.toBeFocused();
});

test('the menu lists the new pages', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'touch only');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Open menu' }).tap();
    await page.getByRole('link', { name: 'Harsh on trial' }).tap();
    await expect(page).toHaveURL('/trial');
});

test('the first tap shows a project in dots, the second opens it', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'touch only');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const link = page.getByRole('list', { name: 'Projects' }).getByRole('link', { name: 'SecPipe' });
    await link.tap();
    await expect(page.getByRole('img', { name: /a closed padlock/ })).toBeVisible();
    await expect(page.getByText('Tap it again to open it.')).toBeVisible();
    await expect(page).toHaveURL('/');
    await link.tap();
    await expect(page).toHaveURL('/work/secpipe');
});
