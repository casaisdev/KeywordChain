import { test, expect } from '@playwright/test';

test('home page loads without console errors and shows Connect Wallet', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await expect(page).toHaveTitle(/KeywordChain/);
  await expect(page.getByRole('button', { name: 'Connect Wallet' })).toBeVisible();
  await page.waitForLoadState('networkidle');

  expect(errors).toEqual([]);
});
