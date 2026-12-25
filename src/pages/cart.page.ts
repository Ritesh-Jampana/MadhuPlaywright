import type { Page } from '@playwright/test';
import { CartPageLocators } from '../locators/cart.locators';

export class CartPage {
  public readonly locators: CartPageLocators;

  constructor(page: Page) {
    this.locators = new CartPageLocators(page);
  }

  async checkout(): Promise<void> {
    await this.locators.checkoutButton.click();
  }

  async removeBackpackFromCart(): Promise<void> {
    await this.locators.removeBackpackButton.click();
  }
}
