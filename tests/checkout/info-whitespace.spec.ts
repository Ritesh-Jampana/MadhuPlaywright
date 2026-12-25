// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Whitespace-only values',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information, enter three spaces in each field and click Continue
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await checkoutPage.submitShippingInfo('   ', '   ', '   ');
      test.fail(true, 'BUG-3: whitespace-only values pass required-field validation');
      await expect(page).toHaveURL('/checkout-step-one.html');
    },
  );
});
