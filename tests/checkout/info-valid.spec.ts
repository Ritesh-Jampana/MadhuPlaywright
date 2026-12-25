// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Valid information proceeds to the overview',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. From the seed state, add Backpack, open the cart and click Checkout
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');
      await expect(checkoutPage.locators.firstName).toBeEmpty();
      await expect(checkoutPage.locators.lastName).toBeEmpty();
      await expect(checkoutPage.locators.postalCode).toBeEmpty();
      await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
      await expect(checkoutPage.locators.continueButton).toBeVisible();

      // 2. Submit the standard data
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
      await expect(page.getByTestId('error')).toBeHidden();
    },
  );
});
