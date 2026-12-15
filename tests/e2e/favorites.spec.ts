import { test, expect } from '../../src/fixtures';

test('a favorite added through the API appears in the UI', async ({
  page,
  productsApi,
  favoritesApi,
}) => {
  const product = (await productsApi.list()).data[0];

  await favoritesApi.clear();
  await favoritesApi.add(product.id);

  await page.goto('/account/favorites');
  await expect(page.getByText(product.name).first()).toBeVisible();
});