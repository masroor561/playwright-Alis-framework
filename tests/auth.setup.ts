import { test as setup, expect } from '@playwright/test';
import { env } from '../src/config/env';
const authFile = 'playwright/.auth/customer.json';
setup('authenticate as customer', async ({ page }) => {
  await page.goto('/auth/login');
  await page.getByTestId('email').fill(env.TEST_USER_EMAIL);
  await page.getByTestId('password').fill(env.TEST_USER_PASSWORD);
  await page.getByTestId('login-submit').click();

  await expect(page).toHaveURL(/account/);
  await page.context().storageState({ path: authFile });
});