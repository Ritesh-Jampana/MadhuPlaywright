// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Finish shows the order confirmation',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack, reach the overview with the standard data and click Finish
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(page).toHaveURL('/checkout-complete.html');
      await expect(page.getByTestId('title')).toHaveText('Checkout: Complete!');
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
      await expect(
        page.getByText(
          'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
        ),
      ).toBeVisible();
      await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Generate PDF order' })).toBeVisible();
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
    },
  );
});
