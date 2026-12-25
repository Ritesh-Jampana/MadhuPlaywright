// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Six items survive a reload of the cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage }) => {
      // 1. Add all six products and open the cart
      await page.getByTestId('add-to-cart-test.allthethings()-t-shirt-(red)').click();
      await page.getByTestId('add-to-cart-sauce-labs-onesie').click();
      await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
      await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();

      const names = cartPage.locators.cartItems.getByTestId('inventory-item-name');
      const quantities = cartPage.locators.cartItems.getByTestId('item-quantity');
      const addedProducts = [
        'Test.allTheThings() T-Shirt (Red)',
        'Sauce Labs Onesie',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Bike Light',
        'Sauce Labs Backpack',
      ];
      await expect(names).toHaveText(addedProducts);
      await expect(quantities).toHaveText(['1', '1', '1', '1', '1', '1']);
      await expect(loggedInInventory.locators.cartBadge).toHaveText('6');

      // 2. Reload the page
      await page.reload();
      await expect(names).toHaveText(addedProducts);
      await expect(loggedInInventory.locators.cartBadge).toHaveText('6');
    },
  );
});
