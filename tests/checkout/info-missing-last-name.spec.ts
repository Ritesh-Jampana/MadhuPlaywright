// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Last Name missing',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information, enter First Name and Zip, then click Continue
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.firstName.fill('Test');
      await checkoutPage.locators.postalCode.fill('12345');
      await checkoutPage.locators.continueButton.click();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByRole('alert')).toHaveText('Error: Last Name is required');
      await expect(checkoutPage.locators.firstName).toHaveValue('Test');
      await expect(checkoutPage.locators.postalCode).toHaveValue('12345');

      // 2. Clear Zip, keep only First Name, and click Continue
      await checkoutPage.locators.postalCode.clear();
      await checkoutPage.locators.continueButton.click();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByRole('alert')).toHaveText('Error: Last Name is required');
    },
  );
});
