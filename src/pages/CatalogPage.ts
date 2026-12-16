import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CatalogPage extends BasePage {
  protected readonly path = '/';
  readonly sort: Locator;
  readonly sortOptions: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly searchBox: Locator;      
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.sort = page.getByTestId('sort');
    this.sortOptions = this.sort.locator('option');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.searchBox = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
  }

  override async waitUntilLoaded(): Promise<void> {
    await expect(this.productNames.first()).toBeVisible();
  }

  /** Reads the real option values from the dropdown. */
  async getSortValues(): Promise<string[]> {
    const values: string[] = [];
    const count = await this.sortOptions.count();
    for (let i = 0; i < count; i++) {
      const value = await this.sortOptions.nth(i).getAttribute('value');
      if (value) values.push(value); // skips the empty placeholder
    }
    return values;
  }

  async sortBy(value: string): Promise<void> {
    await this.sort.selectOption(value);
    }

  async getPrices(): Promise<number[]> {
    const texts = await this.productPrices.allInnerTexts();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async getNames(): Promise<string[]> {
    return this.productNames.allInnerTexts();
  }

  async search(term: string): Promise<void> {        
    await this.searchBox.fill(term);
    await this.searchButton.click();
}
}