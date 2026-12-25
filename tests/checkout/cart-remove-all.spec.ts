// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Removing every item leaves an empty cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage }) => {
      // 1. From the seed state, add Backpack and Bike Light and open the cart
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await expect(cartPage.locators.cartItems).toHaveCount(2);

      // 2. Click Remove on both items
      await page.getByTestId('remove-sauce-labs-backpack').click();
      await page.getByTestId('remove-sauce-labs-bike-light').click();
      await expect(page).toHaveURL('/cart.html');
      await expect(cartPage.locators.cartItems).toHaveCount(0);
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
      await expect(loggedInInventory.locators.cartLink).toHaveAccessibleName('Cart, empty');
      await expect(cartPage.locators.checkoutButton).toBeEnabled();
    },
  );
});
