// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout overview', () => {
  test(
    'Totals with all six products',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. From the seed state, add all six products and go through checkout
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click();
      await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
      await page.getByTestId('add-to-cart-sauce-labs-onesie').click();
      await page.getByTestId('add-to-cart-test.allthethings()-t-shirt-(red)').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');

      const rows = cartPage.locators.cartItems;
      await expect(rows.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)',
      ]);
      await expect(rows.getByTestId('item-quantity')).toHaveText(['1', '1', '1', '1', '1', '1']);
      await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $129.94');
      await expect(page.getByTestId('tax-label')).toHaveText('Tax: $10.40');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $140.34');
    },
  );
});
