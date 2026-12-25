import type { Locator, Page } from '@playwright/test';

export class InventoryPageLocators {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly addBackpackButton: Locator;
  readonly addBikeLightButton: Locator;
  readonly removeBackpackButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.addBackpackButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.addBikeLightButton = page.getByTestId('add-to-cart-sauce-labs-bike-light');
    this.removeBackpackButton = page.getByTestId('remove-sauce-labs-backpack');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.productPrices = page.getByTestId('inventory-item-price');
    this.title = page.getByTestId('title');
  }
}
