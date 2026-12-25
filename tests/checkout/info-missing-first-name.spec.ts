// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'First Name missing',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information, enter Last Name and Zip, then click Continue
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.lastName.fill('User');
      await checkoutPage.locators.postalCode.fill('12345');
      await checkoutPage.locators.continueButton.click();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByRole('alert')).toHaveText('Error: First Name is required');
      await expect(checkoutPage.locators.lastName).toHaveValue('User');
      await expect(checkoutPage.locators.postalCode).toHaveValue('12345');
    },
  );
});
