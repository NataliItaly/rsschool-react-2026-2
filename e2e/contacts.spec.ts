import { test, expect } from '@playwright/test';

test('contacts page has header "Contacts"', async ({ page }) => {
  await page.goto('/contacts');

  //await expect(page.getByRole('heading', { name: 'Contacts' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Contacts' })).toBeVisible();

  //expect(page.getByRole('banner', { name: 'header' })).toBeVisible();
  //expect(page.getByLabel('header')).toBeVisible();
});
