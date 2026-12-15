import { test as base, expect } from '@playwright/test';
import { AccountPage, CatalogPage, LoginPage } from '../pages';
import { ProductsApi } from '../api/ProductsApi';
import { FavoritesApi } from '../api/FavoritesApi';

type Pages = {
  loginPage: LoginPage;
  accountPage: AccountPage;
  catalogPage: CatalogPage;
  favoritesApi: FavoritesApi;
  productsApi: ProductsApi;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  catalogPage: async ({ page }, use) => use(new CatalogPage(page)),
  favoritesApi: async ({ request }, use) => use(new FavoritesApi(request)),
  productsApi: async ({ request }, use) => use(new ProductsApi(request)),
});

export { expect };