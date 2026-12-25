// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'All fields empty',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information and click Continue
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.continueButton.click();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByRole('alert')).toHaveText('Error: First Name is required');
      // The error icons have no role, label or test id, so the class is the only handle
      await expect(page.locator('.error_icon')).toHaveCount(3);
    },
  );
});
