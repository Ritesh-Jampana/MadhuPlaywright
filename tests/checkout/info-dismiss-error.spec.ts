// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout information', () => {
  test(
    'Error message can be dismissed',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // The error icons have no role, label or test id, so the class is the only handle
      const errorIcons = page.locator('.error_icon');

      // 1. Add Backpack, go to checkout information and click Continue with empty fields
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.locators.continueButton.click();
      await expect(page.getByRole('alert')).toHaveText('Error: First Name is required');
      await expect(errorIcons).toHaveCount(3);
      const dismissButton = page.getByRole('button', { name: 'Dismiss error' });
      await expect(dismissButton).toBeVisible();

      // 2. Click "Dismiss error"
      await dismissButton.click();
      await expect(page.getByRole('alert')).toBeHidden();
      await expect(errorIcons).toHaveCount(0);
      await expect(page).toHaveURL('/checkout-step-one.html');
    },
  );
});
