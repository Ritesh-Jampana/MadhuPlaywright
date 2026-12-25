// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Zip/Postal Code missing',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information, enter First and Last Name, then click Continue
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.firstName.fill('Test');
      await checkoutPage.locators.lastName.fill('User');
      await checkoutPage.locators.continueButton.click();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByRole('alert')).toHaveText('Error: Postal Code is required');
      await expect(checkoutPage.locators.firstName).toHaveValue('Test');
      await expect(checkoutPage.locators.lastName).toHaveValue('User');
    },
  );
});
