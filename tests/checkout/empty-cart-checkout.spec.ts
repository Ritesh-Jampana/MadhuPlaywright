// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Checkout with an empty cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage }) => {
      // 1. From the seed state, open the cart without adding anything
      await loggedInInventory.openCart();
      await expect(page).toHaveURL('/cart.html');
      await expect(cartPage.locators.cartItems).toHaveCount(0);
      await expect(cartPage.locators.checkoutButton).toBeVisible();

      // 2. Click Checkout: the user must stay on the cart
      await cartPage.checkout();
      test.fail(true, 'BUG-1: checkout is allowed with an empty cart');
      await expect(page).toHaveURL('/cart.html');
    },
  );
});
