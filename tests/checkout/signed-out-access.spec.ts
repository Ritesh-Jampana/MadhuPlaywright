// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Checkout pages are blocked without a session',
    { tag: ['@regression'] },
    async ({ page, context, loggedInInventory }) => {
      const error = page.getByTestId('error');

      // 1. Clear the browser context cookies, then navigate to /cart.html
      await expect(loggedInInventory.locators.title).toHaveText('Products');
      await context.clearCookies();
      await page.goto('/cart.html');
      await expect(page).toHaveURL('/');
      await expect(error).toHaveText(
        "Epic sadface: You can only access '/cart.html' when you are logged in.",
      );

      // 2. Navigate in turn to the three checkout pages
      for (const path of [
        '/checkout-step-one.html',
        '/checkout-step-two.html',
        '/checkout-complete.html',
      ]) {
        await page.goto(path);
        await expect(page).toHaveURL('/');
        await expect(error).toHaveText(
          `Epic sadface: You can only access '${path}' when you are logged in.`,
        );
      }
    },
  );
});
