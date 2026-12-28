import { test, expect } from '@playwright/test';

const product = {
  id: 1,
  title: 'E2E Test Product',
  price: 9.99,
  description: 'A deterministic product for the cart persistence journey.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: { rate: 4, count: 10 },
};

test('cart contents remain available after reloading the application', async ({ page }) => {
  await page.addInitScript(() => {
    const initialized = sessionStorage.getItem('cart-e2e-initialized');

    if (!initialized) {
      localStorage.removeItem('cart-storage');
      sessionStorage.setItem('cart-e2e-initialized', 'true');
    }
  });

  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([product]),
    });
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('link', { name: /Shopping cart: 1 items/iu })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('link', { name: /Shopping cart: 1 items/iu })).toBeVisible();
  await page.getByRole('link', { name: /Shopping cart: 1 items/iu }).click();

  await expect(page.getByText('E2E Test Product', { exact: true })).toBeVisible();
  await expect(page.getByText('9.99 €', { exact: true })).toBeVisible();
});
