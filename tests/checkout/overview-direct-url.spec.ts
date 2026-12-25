// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout overview', () => {
  test(
    'Direct URL to the overview skips the information step',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory }) => {
      // 1. Add Backpack and navigate straight to the overview
      await loggedInInventory.addBackpackToCart();
      await expect(loggedInInventory.locators.cartBadge).toHaveText('1');
      await page.goto('/checkout-step-two.html');
      test.fail(true, 'BUG-4: the overview is reachable without the information step');
      await expect(page).toHaveURL('/checkout-step-one.html');
    },
  );

  test(
    'Direct URL to the overview with an empty cart',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory }) => {
      // 2. In a fresh seed state with an empty cart, navigate straight to the overview
      await expect(loggedInInventory.locators.cartLink).toHaveAccessibleName('Cart, empty');
      await page.goto('/checkout-step-two.html');
      test.fail(true, 'BUG-4: the overview is reachable with an empty cart');
      await expect(page).toHaveURL(/\/(cart|inventory)\.html$/);
    },
  );
});
