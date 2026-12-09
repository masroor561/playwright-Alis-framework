import {expect,  type Page} from '@playwright/test';
export abstract class BasePage {
    protected abstract readonly path: string;
    constructor(protected readonly page: Page) {}
    async open(): Promise<this> {
        await this.page.goto(this.path);
        await this.waitUntilLoaded();
        return this;
    }
    async waitUntilLoaded(): Promise<void> {
    await expect(this.page.getByTestId('nav-home')).toBeAttached();
  }
}
