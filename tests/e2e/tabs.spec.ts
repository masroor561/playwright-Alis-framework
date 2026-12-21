import { test, expect } from '../../src/fixtures';
import { findTab, getTab, openTabs, waitForNewTab } from '../../src/utils/tabs';

test.describe('Multi-tab handling', () => {
  test('switch control to the 3rd of 5 open tabs', async ({ context, productsApi }) => {
    const products = (await productsApi.list()).data.slice(0, 5);
    await openTabs(context, products.map((p) => `/product/${p.id}`));

    expect(context.pages()).toHaveLength(5);

    const third = getTab(context, 3);
    await third.bringToFront();

    await expect(third).toHaveURL(new RegExp(products[2].id));
    await expect(third.getByRole('heading', { name: products[2].name, exact: true })).toBeVisible();
  });

  test('find a tab by its URL instead of its position', async ({ context, productsApi }) => {
    const products = (await productsApi.list()).data.slice(0, 5);
    await openTabs(context, products.map((p) => `/product/${p.id}`));

    const target = findTab(context, products[3].id);
    await target.bringToFront();

    await expect(target.getByRole('heading', { name: products[3].name, exact: true })).toBeVisible();
  });

  test('capture a tab opened by the page', async ({ page, context, productsApi }) => {
    const product = (await productsApi.list()).data[0];
    await page.goto('/');

    // window.open stands in for a link with target="_blank"
    const newTab = await waitForNewTab(context, () =>
      page.evaluate((url) => void window.open(url, '_blank'), `/product/${product.id}`),
    );

    await expect(newTab).toHaveURL(new RegExp(product.id));
    await expect(page).not.toHaveURL(new RegExp(product.id)); // the original tab is untouched
  });
});