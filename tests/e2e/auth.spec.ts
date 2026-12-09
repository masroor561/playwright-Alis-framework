import { test, expect } from '@playwright/test';

test('customer session is reused @smoke', async ({ page }) => {
  await page.goto('/account');
  await expect(page).toHaveURL('/account');
});