// e2e/helpers.ts
import type { Page } from '@playwright/test';

export const testProduct = {
  id: 1,
  title: 'E2E Test Product',
  price: 9.99,
  description: 'A deterministic product for E2E tests.',
  category: 'test',
  image: 'https://example.com/product.png',
  rating: {
    rate: 4,
    count: 10,
  },
};

export async function mockProducts(page: Page) {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([testProduct]),
    });
  });
}

export async function clearCart(page: Page) {
  await page.addInitScript(() => {
    const key = 'cart-e2e-initialized';

    if (!sessionStorage.getItem(key)) {
      localStorage.removeItem('cart-storage');
      sessionStorage.setItem(key, 'true');
    }
  });
}
