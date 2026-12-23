import type { Locator, Page } from '@playwright/test';

export class CartPageLocators {
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.cartItems = page.getByTestId('inventory-item');
  }
}
