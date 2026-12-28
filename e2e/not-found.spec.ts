import { test, expect } from '@playwright/test';

test('user sees not found page for an unknown route', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByText('404', { exact: true })).toBeVisible();
  await expect(page.getByText('Page not found')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to Main' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to Main' }).click();
  await expect(page).toHaveURL((url) => url.pathname === '/');
});
