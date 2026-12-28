import { expect, test } from '@playwright/test';
import { mockProducts } from './helpers';

test.describe('Theme', () => {
  test.beforeEach(async ({ page }) => {
    await mockProducts(page);
  });

  test('toggles between light and dark themes', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');

    await expect(html).toHaveAttribute('data-theme', 'light');

    await page.getByRole('button', { name: /switch to dark theme/i }).click();

    await expect(html).toHaveAttribute('data-theme', 'dark');

    await expect(page.getByRole('button', { name: /switch to light theme/i })).toBeVisible();

    await page.getByRole('button', { name: /switch to light theme/i }).click();

    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
