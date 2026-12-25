// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout overview', () => {
  test(
    'Cancel on the overview returns to inventory and keeps the cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light and reach the overview with the standard data
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $43.18');

      // 2. Click Cancel
      await page.getByRole('button', { name: 'Cancel' }).click();
      await expect(page).toHaveURL('/inventory.html');
      await expect(loggedInInventory.locators.cartBadge).toHaveText('2');
      await expect(loggedInInventory.locators.removeBackpackButton).toBeVisible();
      await expect(page.getByTestId('remove-sauce-labs-bike-light')).toBeVisible();

      // 3. Open the cart
      await loggedInInventory.openCart();
      await expect(cartPage.locators.cartItems.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
    },
  );
});
