// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Long values, special characters and non-numeric postal code are accepted',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      const error = page.getByTestId('error');

      // 1. Add Backpack, go to checkout information and submit very long values
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('A'.repeat(500), 'B'.repeat(500), '9'.repeat(100));
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(error).toBeHidden();

      // 2. Return to the information page and submit markup, accented and spaced values
      await page.goto('/checkout-step-one.html');
      await checkoutPage.submitShippingInfo('<b>x</b>', "O'Brien-Zoë", 'SW1A 1AA');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(error).toBeHidden();

      // 3. Return to the information page and submit digits, symbols and letters
      await page.goto('/checkout-step-one.html');
      await checkoutPage.submitShippingInfo('1234', '!@#$', 'abcde');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(error).toBeHidden();
    },
  );
});
