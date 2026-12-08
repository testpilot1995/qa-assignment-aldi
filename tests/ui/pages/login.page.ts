import { type Locator, type Page, expect } from '@playwright/test';
import { LOGIN } from '../modules/const/paths';

export class LoginPage {

  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId('login-username');
    this.passwordInput = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-submit');
    this.errorMessage = page.getByTestId('login-error');
    this.logoutButton = page.getByTestId('logout-button');
  }

  async goto() {
    await this.page.goto(LOGIN);
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoggedIn() {
    await expect(this.page).not.toHaveURL((url) => url.pathname === LOGIN);
    await expect(this.logoutButton).toBeVisible();
  }

  async expectLoginError(message: string | RegExp) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
    await expect(this.page).toHaveURL((url) => url.pathname === LOGIN);
  }
}
