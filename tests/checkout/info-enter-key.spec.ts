// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Enter key submits the form from Zip/Postal Code',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, go to checkout information, type the standard data and press Enter in Zip
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.firstName.fill('Test');
      await checkoutPage.locators.lastName.fill('User');
      await checkoutPage.locators.postalCode.fill('12345');
      await expect(page).toHaveURL('/checkout-step-one.html');
      await checkoutPage.locators.postalCode.press('Enter');
      test.fail(true, 'BUG-2: Enter acts as Cancel instead of submitting');
      await expect(page).toHaveURL('/checkout-step-two.html');
    },
  );

  test(
    'Enter key submits the form from First Name',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 2. From checkout information with the standard data, press Enter in First Name
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.firstName.fill('Test');
      await checkoutPage.locators.lastName.fill('User');
      await checkoutPage.locators.postalCode.fill('12345');
      await expect(page).toHaveURL('/checkout-step-one.html');
      await checkoutPage.locators.firstName.press('Enter');
      test.fail(true, 'BUG-2: Enter acts as Cancel instead of submitting');
      await expect(page).toHaveURL('/checkout-step-two.html');
    },
  );

  test(
    'Enter key submits the form from Last Name',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 2. From checkout information with the standard data, press Enter in Last Name
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.firstName.fill('Test');
      await checkoutPage.locators.lastName.fill('User');
      await checkoutPage.locators.postalCode.fill('12345');
      await expect(page).toHaveURL('/checkout-step-one.html');
      await checkoutPage.locators.lastName.press('Enter');
      test.fail(true, 'BUG-2: Enter acts as Cancel instead of submitting');
      await expect(page).toHaveURL('/checkout-step-two.html');
    },
  );
});
