import { expect, test } from '@playwright/test';
import { clearCart, mockProducts, testProduct } from './helpers';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await clearCart(page);
    await mockProducts(page);
  });

  test('cart persists across navigation', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /add to cart/iu }).click();

    const cartSummary = page.getByRole('link', { name: /shopping cart/iu });

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');

    await page.goto('/cart');

    await expect(page.getByText(testProduct.title, { exact: true })).toBeVisible();

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');

    await page.goto('/');

    await expect(page.getByText(testProduct.title, { exact: true })).toBeVisible();

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');
  });

  test('cart persists after page reload', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /add to cart/iu }).click();

    const cartSummary = page.getByRole('link', { name: /shopping cart/iu });

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');

    await page.reload();

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');

    await page.goto('/cart');

    await expect(page.getByText(testProduct.title, { exact: true })).toBeVisible();

    await expect(page.getByRole('listitem').filter({ hasText: testProduct.title })).toBeVisible();
  });
});
