import { test } from '../../src/fixtures';
import { Toast } from '../../src/components/Toast';

test.describe('Cart toasts', () => {
  test('a success toast confirms the item was added, then disappears', async ({
    page,
    productsApi,
  }) => {
    const product = (await productsApi.list()).data[0];
    const toast = new Toast(page);

    await page.goto(`/product/${product.id}`);
    await page.getByTestId('add-to-cart').click();

    await toast.expectSuccess('Product added to shopping cart.');
    await toast.expectGone();
  });

  test('a success toast confirms the item was removed from the cart', async ({
    page,
    productsApi,
  }) => {
    const product = (await productsApi.list()).data[0];
    const toast = new Toast(page);

    // Setup: add the item, then wait for its toast to go away so it can't
    // be mistaken for the removal toast below.
    await page.goto(`/product/${product.id}`);
    await page.getByTestId('add-to-cart').click();
    await toast.expectSuccess('Product added to shopping cart.');
    await toast.expectGone();

    // Action: remove it from the cart
    await page.goto('/checkout');
    await page
      .getByRole('row', { name: new RegExp(product.name) })
      .locator('a.btn-danger')
      .click();

    await toast.expectSuccess(/product deleted/i);
  });
});