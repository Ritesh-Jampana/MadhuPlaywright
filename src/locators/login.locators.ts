import type { Locator, Page } from '@playwright/test';

export class LoginPageLocators {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;

  constructor(page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('login-container').getByRole('alert');
    this.errorCloseButton = page.getByRole('button', { name: 'Dismiss error' });
  }
}
