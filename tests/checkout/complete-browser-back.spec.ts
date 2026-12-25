// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Browser Back after completion',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Complete an order for the Backpack, then use browser Back
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
      await page.goBack();
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
      test.fail(true, 'BUG-6: Back shows an empty overview with a Finish button');
      await expect(page).toHaveURL(/\/(cart|inventory)\.html$/);
    },
  );
});
