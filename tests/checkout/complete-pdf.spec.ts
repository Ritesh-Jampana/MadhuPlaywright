// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Generate PDF order downloads a file',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Complete an order for the Backpack and click "Generate PDF order"
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();

      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Generate PDF order' }).click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(
        /^swag-labs-order-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.pdf$/,
      );
      await expect(page).toHaveURL('/checkout-complete.html');
    },
  );
});
