import { Page } from "@playwright/test";
import { LoginPageLocators } from "../locators/login.locators";

export class LoginPageFunctions {
  
  constructor(private readonly page: Page) {}
  

  async login(username: string, password: string): Promise<void> {    
    const loginLocators = new LoginPageLocators(this.page);
    await loginLocators.username.fill(username);
    await loginLocators.password.fill(password);
    await loginLocators.loginButton.click();
  }

  async invalidLogin(username: string, password: string): Promise<void> {
    const loginLocators = new LoginPageLocators(this.page);
    await loginLocators.username.fill(username);
    await loginLocators.password.fill(password);
    await loginLocators.loginButton.click();
    await loginLocators.errorMessage.waitFor({ state: 'visible' });
  }
}