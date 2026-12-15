import { test, expect } from '../../src/fixtures';

// Matches the product list request, e.g. http://localhost:8091/products?page=0
const PRODUCT_LIST = /\/products(\?.*)?$/;

test('UI shows a product name changed in the response', async ({ page }) => {
  await page.route(PRODUCT_LIST, async (route) => {
    const response = await route.fetch();     // get the real response first
    const json = await response.json();
    json.data[0].name = 'Mocked Hammer';      // change one field
    await route.fulfill({ response, json });  // send the changed version to the page
  });

  await page.goto('/');
  await expect(page.getByTestId('product-name').first()).toHaveText('Mocked Hammer');
});

test('UI handles an empty product list', async ({ page }) => {
  await page.route(PRODUCT_LIST, async (route) => {
    const response = await route.fetch();
    const json = await response.json();
    json.data = [];
    json.total = 0;
    await route.fulfill({ response, json });
  });

  await Promise.all([page.waitForResponse(PRODUCT_LIST), page.goto('/')]);
  await expect(page.getByTestId('product-name')).toHaveCount(0);
});

test('UI handles a server error from the products API', async ({ page }) => {
  await page.route(PRODUCT_LIST, (route) =>
    route.fulfill({ status: 500, json: { message: 'Server error' } }),
  );

  await Promise.all([page.waitForResponse(PRODUCT_LIST), page.goto('/')]);
  await expect(page.getByTestId('product-name')).toHaveCount(0);
});