import type { Page } from '@playwright/test';
import { LoginPageLocators } from '../locators/login.locators';

export class LoginPageFunctions {
  constructor(private readonly page: Page) {}

  async login(username: string, password: string): Promise<void> {
    await this.page.locator(LoginPageLocators.usernameInput).fill(username);
    await this.page.locator(LoginPageLocators.passwordInput).fill(password);
    await this.page.locator(LoginPageLocators.loginButton).click();
  }
}
