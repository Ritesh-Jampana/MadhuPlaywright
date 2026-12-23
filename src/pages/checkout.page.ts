import { Page } from '@playwright/test';
import { CheckoutPageLocators } from '../locators/checkout.locators';

export class CheckoutPage {
  public readonly locators: CheckoutPageLocators;
  constructor(page: Page) {
    this.locators = new CheckoutPageLocators(page);
  }

  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.locators.firstName.fill(firstName);
    await this.locators.lastName.fill(lastName);
    await this.locators.postalCode.fill(postalCode);
    await this.locators.continueButton.click();
  }

  async verifyCheckoutSummaryIsVisible(): Promise<void> {
    await this.locators.checkoutSummary.waitFor({ state: 'visible' });
  }

  async clickFinishButton(): Promise<void> {
    await this.locators.finishButton.click();
  }

  async verifyThankYouMessageIsVisible(): Promise<void> {
    await this.locators.thankYouMessage.waitFor({ state: 'visible' });
  }
}
