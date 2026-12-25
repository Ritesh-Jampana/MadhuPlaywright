// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout overview', () => {
  test(
    'Reload keeps the overview',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light, reach the overview and reload
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await page.reload();
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(cartPage.locators.cartItems.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
      await expect(loggedInInventory.locators.cartBadge).toHaveText('2');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $43.18');
    },
  );
});
