// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Back Home returns to inventory',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Complete an order for the Backpack, then click "Back Home"
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
      await page.getByRole('button', { name: 'Back Home' }).click();
      await expect(page).toHaveURL('/inventory.html');
      await expect(loggedInInventory.locators.title).toHaveText('Products');
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
      await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(6);
    },
  );
});
