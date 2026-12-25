// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Reload and browser Back clear the entered data',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      const { firstName, lastName, postalCode } = checkoutPage.locators;

      // 1. Add Backpack, go to checkout information, type "Test" in First Name and reload
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await firstName.fill('Test');
      await page.reload();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(firstName).toBeEmpty();
      await expect(lastName).toBeEmpty();
      await expect(postalCode).toBeEmpty();
      await expect(page.getByTestId('error')).toBeHidden();

      // 2. Submit the standard data, then use browser Back
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await page.goBack();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(firstName).toBeEmpty();
      await expect(lastName).toBeEmpty();
      await expect(postalCode).toBeEmpty();

      // 3. Use browser Forward
      await page.goForward();
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $32.39');
    },
  );
});
