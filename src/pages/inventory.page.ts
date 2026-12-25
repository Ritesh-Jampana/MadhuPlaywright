import type { Page } from '@playwright/test';
import { InventoryPageLocators } from '../locators/inventory.locators';

export type SortOption =
  'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

export class InventoryPage {
  public readonly locators: InventoryPageLocators;

  constructor(page: Page) {
    this.locators = new InventoryPageLocators(page);
  }

  async addBackpackToCart(): Promise<void> {
    await this.locators.addBackpackButton.click();
  }

  async addBikeLightToCart(): Promise<void> {
    await this.locators.addBikeLightButton.click();
  }

  async removeBackpackFromCart(): Promise<void> {
    await this.locators.removeBackpackButton.click();
  }

  async logout(): Promise<void> {
    await this.locators.menuButton.click();
    await this.locators.logoutButton.click();
  }

  async sortProductsBy(option: SortOption): Promise<void> {
    await this.locators.sortDropdown.selectOption({ label: option });
  }

  async openCart(): Promise<void> {
    await this.locators.cartLink.click();
  }
}
