import { expect, type Locator, type Page } from '@playwright/test';
import { AccountPage } from './AccountPage';
import { BasePage } from './BasePage';

export type Credentials = { email: string; password: string };

export class LoginPage extends BasePage {
  protected readonly path = '/auth/login';
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.submit = page.getByTestId('login-submit');
    this.error = page.getByTestId('login-error');
  }

  override async waitUntilLoaded(): Promise<void> {
    await expect(this.email).toBeVisible();
  }

  /** Performs the login only. Use it for negative tests. */
  async login({ email, password }: Credentials): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }

  /** Logs in and returns the account page once it is ready. */
  async loginAs(credentials: Credentials): Promise<AccountPage> {
    await this.login(credentials);
    const account = new AccountPage(this.page);
    await account.waitUntilLoaded();
    return account;
  }
}