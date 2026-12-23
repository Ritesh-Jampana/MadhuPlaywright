import type { Page } from '@playwright/test';
import { InventoryPageLocators } from '../locators/inventory.locators';

export class InventoryPage {
  public readonly locators: InventoryPageLocators;
  constructor(page: Page) {
    this.locators = new InventoryPageLocators(page);
  }

  async addBackPackToCart(): Promise<void> {
    await this.locators.addBackPackButton.click();
  }

  async removeBackPackFromCart(): Promise<void> {
    await this.locators.removeBackPackButton.click();
  }

  async logout(): Promise<void> {
    await this.locators.menuButton.click();
    await this.locators.logoutButton.click();
  }

  async sortProductsBy(label: string): Promise<void> {
    await this.locators.sortButton.selectOption(label);
  }

  async gotoCartAndCheckout(): Promise<void> {
    await this.locators.cartButton.click();
    await this.locators.checkoutButton.click();
  }
}
