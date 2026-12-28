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

    await page.getByRole('button', { name: /switch to dark theme/iu }).click();

    await expect(html).toHaveAttribute('data-theme', 'dark');

    await expect(page.getByRole('button', { name: /switch to light theme/iu })).toBeVisible();

    await page.getByRole('button', { name: /switch to light theme/iu }).click();

    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
