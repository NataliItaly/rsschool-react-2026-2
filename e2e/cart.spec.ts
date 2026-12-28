// e2e/cart.spec.ts
import { expect, test } from '@playwright/test';
import { clearCart, mockProducts, testProduct } from './helpers';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await clearCart(page);
    await mockProducts(page);
  });

  test('adds a product to the cart and updates the summary', async ({ page }) => {
    await page.goto('/');

    const productCard = page.getByText(testProduct.title, { exact: true });
    await expect(productCard).toBeVisible();

    await page.getByRole('button', { name: /add to cart/iu }).click();

    const cartSummary = page.getByRole('link', { name: /shopping cart/iu });

    await expect(cartSummary).toContainText('1');
    await expect(cartSummary).toContainText('9.99');

    await page.getByRole('button', { name: /add to cart/iu }).click();

    await expect(cartSummary).toContainText('2');
    await expect(cartSummary).toContainText('19.98');
  });

  test('updates the product quantity and cart total', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /add to cart/iu }).click();
    await page.goto('/cart');

    const cartItem = page.getByRole('listitem').filter({ hasText: testProduct.title });

    await expect(cartItem).toBeVisible();
    await expect(cartItem.getByText('1', { exact: true })).toBeVisible();

    await cartItem
      .getByRole('button', {
        name: `Increase quantity of ${testProduct.title}`,
      })
      .click();

    await expect(cartItem.getByText('2', { exact: true })).toBeVisible();

    await cartItem
      .getByRole('button', {
        name: `Decrease quantity of ${testProduct.title}`,
      })
      .click();

    await expect(cartItem.getByText('1', { exact: true })).toBeVisible();
  });
});
