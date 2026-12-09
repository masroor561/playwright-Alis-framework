import { test as base, expect } from '@playwright/test';
import { AccountPage, CatalogPage, LoginPage } from '../pages';

type Pages = {
  loginPage: LoginPage;
  accountPage: AccountPage;
  catalogPage: CatalogPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  catalogPage: async ({ page }, use) => use(new CatalogPage(page)),
});

export { expect };