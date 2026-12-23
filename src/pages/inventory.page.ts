import type { Page } from '@playwright/test';
import { InventoryPageLocators } from '../locators/inventory.locators';

export class InventoryPage {
  public readonly locators: InventoryPageLocators;
  constructor(page: Page) {
    this.locators = new InventoryPageLocators(page);
  }

  async addBackPackToCart(): Promise<void> {
    await this.locators.backPackButton.click();
  }

  async logout(): Promise<void> {
    await this.locators.menuButton.click();
    await this.locators.logoutButton.click();
  }
}
