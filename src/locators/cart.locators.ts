import type { Locator, Page } from '@playwright/test';

export class CartPageLocators {
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;
  readonly removeBackpackButton: Locator;

  constructor(page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.cartItems = page.getByTestId('inventory-item');
    this.removeBackpackButton = page.getByTestId('remove-sauce-labs-backpack');
  }
}
