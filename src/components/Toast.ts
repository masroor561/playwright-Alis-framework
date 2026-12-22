import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Component object for the app's toast notifications (ngx-toastr).
 * Toasts appear in #toast-container, carry a type class such as
 * "toast-success", and remove themselves after a few seconds.
 */
export class Toast {
  readonly message: Locator;
  readonly success: Locator;

  constructor(page: Page) {
    const container = page.locator('#toast-container');
    this.message = container.getByRole('alert').first();
    this.success = container.locator('.toast-success').first();
  }

  /** Waits for a success toast and checks its text. */
  async expectSuccess(text: string | RegExp): Promise<void> {
    await expect(this.success).toBeVisible();
    await expect(this.message).toHaveText(text);
  }

  /** Waits until the toast has disappeared on its own. */
  async expectGone(timeout = 10_000): Promise<void> {
    await expect(this.message).toBeHidden({ timeout });
  }
}