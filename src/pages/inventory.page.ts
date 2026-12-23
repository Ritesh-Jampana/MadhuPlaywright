import type { Page } from '@playwright/test';
import { InventoryPageLocators } from '../locators/inventory.locators';

export type SortOption =
  'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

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

  async sortProductsBy(option: SortOption): Promise<void> {
    await this.locators.sortDropDown.selectOption({ label: option });
  }

  async openCart(): Promise<void> {
    await this.locators.cartButton.click();
  }
}
