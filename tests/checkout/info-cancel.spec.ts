// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Cancel returns to the cart with items intact',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light, open the cart and click Checkout
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await expect(page).toHaveURL('/checkout-step-one.html');

      // 2. Type "Test" in First Name and click Cancel
      await checkoutPage.locators.firstName.fill('Test');
      await page.getByRole('button', { name: 'Cancel' }).click();
      await expect(page).toHaveURL('/cart.html');
      await expect(cartPage.locators.cartItems.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
      await expect(loggedInInventory.locators.cartBadge).toHaveText('2');

      // 3. Click Checkout again
      await cartPage.checkout();
      await expect(checkoutPage.locators.firstName).toBeEmpty();
      await expect(checkoutPage.locators.lastName).toBeEmpty();
      await expect(checkoutPage.locators.postalCode).toBeEmpty();
      await expect(page.getByTestId('error')).toBeHidden();
    },
  );
});
