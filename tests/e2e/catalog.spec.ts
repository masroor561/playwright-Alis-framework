import { test, expect } from '../../src/fixtures';

test('every sort option orders the products correctly', async ({ catalogPage }) => {
  await catalogPage.open();
  const values = await catalogPage.getSortValues();

  for (const value of values) {
    await test.step(`sort by ${value}`, async () => {
      const [field, direction] = value.split(',');
      await catalogPage.sortBy(value);

      await expect(async () => {
        if (field === 'price') {
          const prices = await catalogPage.getPrices();
          const expected = [...prices].sort((a, b) => (direction === 'asc' ? a - b : b - a));
          expect(prices).toEqual(expected);
        } else if (field === 'name') {
          const names = await catalogPage.getNames();
          const expected = [...names].sort((a, b) =>
            direction === 'asc' ? a.localeCompare(b) : b.localeCompare(a),
          );
          expect(names).toEqual(expected);
        }
      }).toPass({ timeout: 10_000 });
    });
  }
});
