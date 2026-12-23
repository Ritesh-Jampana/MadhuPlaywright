import { Page } from '@playwright/test';
import { checkoutPageLocators } from '../locators/checkout.locators';

export class CheckoutPage {
  public readonly locators: checkoutPageLocators;
  constructor(page: Page) {
    this.locators = new checkoutPageLocators(page);
  }

  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.locators.firstName.fill(firstName);
    await this.locators.lastName.fill(lastName);
    await this.locators.postalCode.fill(postalCode);
    await this.locators.continueButton.click();
  }

  async clickFinishButton(): Promise<void> {
    await this.locators.finishButton.click();
  }
}
