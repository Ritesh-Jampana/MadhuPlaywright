// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Continue Shopping keeps the cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage }) => {
      // 1. From the seed state, add Backpack and Bike Light and open the cart
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await expect(cartPage.locators.cartItems).toHaveCount(2);

      // 2. Click "Continue Shopping"
      await page.getByRole('button', { name: 'Continue Shopping' }).click();
      await expect(page).toHaveURL('/inventory.html');
      await expect(loggedInInventory.locators.cartBadge).toHaveText('2');
      await expect(loggedInInventory.locators.removeBackpackButton).toBeVisible();
      await expect(page.getByTestId('remove-sauce-labs-bike-light')).toBeVisible();
    },
  );
});
