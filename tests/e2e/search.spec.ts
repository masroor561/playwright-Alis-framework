import { z } from 'zod';
import { test, expect } from '../../src/fixtures';
import { loadData } from '../../src/data/loadData';

const searchCases = loadData(
  'search-terms.json',
  z.array(z.object({ term: z.string().min(1) })),
);

for (const { term } of searchCases) {
  test(`search for "${term}" returns matching products`, async ({ catalogPage }) => {
    await catalogPage.open();
    await catalogPage.search(term);

    await expect(async () => {
      const names = await catalogPage.getNames();
      expect(names.length).toBeGreaterThan(0);
      for (const name of names) {
        expect(name.toLowerCase()).toContain(term);
      }
    }).toPass();
  });
}