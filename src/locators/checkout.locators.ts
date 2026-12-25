import type { Locator, Page } from '@playwright/test';

export class CheckoutPageLocators {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly checkoutSummary: Locator;
  readonly thankYouMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.checkoutSummary = page.getByTestId('checkout-summary-container');
    this.thankYouMessage = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.errorMessage = page.getByRole('alert');
  }
}
