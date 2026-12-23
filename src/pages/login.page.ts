import type { Page } from '@playwright/test';
import { LoginPageLocators } from '../locators/login.locators';

export class LoginPage {
  public readonly locators: LoginPageLocators;

  constructor(private readonly page: Page) {
    this.locators = new LoginPageLocators(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.locators.username.fill(username);
    await this.locators.password.fill(password);
    await this.locators.loginButton.click();
  }

  async dismissError(): Promise<void> {
    await this.locators.errorCloseButton.click();
  }
}
