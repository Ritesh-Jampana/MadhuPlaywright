// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Finish, confirmation and Back Home', () => {
  test(
    'Reloading the confirmation page',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      const pdfButton = page.getByRole('button', { name: 'Generate PDF order' });

      // 1. Complete an order for the Backpack, then reload
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await checkoutPage.finish();
      await expect(pdfButton).toBeVisible();
      await page.reload();
      await expect(page).toHaveURL('/checkout-complete.html');
      await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
      await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
      await expect(loggedInInventory.locators.cartBadge).toBeHidden();
      test.fail(true, 'BUG-5: the PDF button disappears after a reload');
      await expect(pdfButton).toBeVisible();
    },
  );
});
