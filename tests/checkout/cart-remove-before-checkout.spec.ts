// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Removing an item before checkout updates the overview',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light, open the cart and click Remove on the Backpack
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await page.getByTestId('remove-sauce-labs-backpack').click();
      const items = cartPage.locators.cartItems;
      await expect(items.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Bike Light']);
      await expect(items.getByTestId('inventory-item-price')).toHaveText(['$9.99']);
      await expect(loggedInInventory.locators.cartBadge).toHaveText('1');

      // 2. Click Checkout and submit the standard data
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(items.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Bike Light']);
      await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $9.99');
      await expect(page.getByTestId('tax-label')).toHaveText('Tax: $0.80');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $10.79');
    },
  );
});
