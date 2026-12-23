import type { Locator, Page } from '@playwright/test';

export class InventoryPageLocators {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly addBackPackButton: Locator;
  readonly removeBackPackButton: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  readonly sortButton: Locator;
  readonly productPrices: Locator;
  readonly checkoutButton: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.addBackPackButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.removeBackPackButton = page.getByTestId('remove-sauce-labs-backpack');
    this.cartButton = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortButton = page.getByRole('combobox', { name: 'Sort products' });
    this.productPrices = page.getByTestId('inventory-item-price');
    this.checkoutButton = page.getByRole('button', { name: 'checkout' });
    this.title = page.getByTestId('title');
  }
}
