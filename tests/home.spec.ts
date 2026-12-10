import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Aditya Chinchakar/);
});

test('hero heading is visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('selected work lists project case studies', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 2, name: 'Selected Work' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'View Aulys case study' })).toBeVisible();
});
