// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Cart is empty after completion',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light and complete the order
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(page).toHaveURL('/checkout-complete.html');
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();

      // 2. Navigate to the cart
      await page.goto('/cart.html');
      await expect(cartPage.locators.checkoutButton).toBeVisible();
      await expect(cartPage.locators.cartItems).toHaveCount(0);
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
    },
  );
});
