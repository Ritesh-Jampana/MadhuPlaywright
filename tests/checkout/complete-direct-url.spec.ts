// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Direct URL to the confirmation without an order',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory }) => {
      // 1. From the seed state, navigate straight to /checkout-complete.html
      await expect(loggedInInventory.locators.title).toHaveText('Products');
      await page.goto('/checkout-complete.html');
      test.fail(true, 'BUG-7: the success message is shown without an order');
      await expect(page).not.toHaveURL('/checkout-complete.html');
    },
  );
});
