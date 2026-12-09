import { test, expect } from '../../src/fixtures';

test('products API returns the expected shape', async ({ productsApi }) => {
  const result = await productsApi.list();
  expect(result.data.length).toBeGreaterThan(0);
});

test('price sort is correct across all pages', async ({ productsApi }) => {
  const first = await productsApi.list({ sort: 'price,asc' });
  const prices = first.data.map((p) => p.price);

  for (let page = 2; page <= first.last_page; page++) {
    const next = await productsApi.list({ sort: 'price,asc', page });
    prices.push(...next.data.map((p) => p.price));
  }

  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});