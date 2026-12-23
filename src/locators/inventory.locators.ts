import type { Locator, Page } from '@playwright/test';

export class InventoryPageLocators {
  readonly menuButton: Locator;
  readonly logoutButton: Locator;
  readonly backPackButton: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByTestId('logout-sidebar-link');
    this.backPackButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.cartButton = page.getByTestId('shopping-cart-link');
  }
}
