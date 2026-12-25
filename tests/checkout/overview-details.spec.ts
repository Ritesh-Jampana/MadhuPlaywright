// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Checkout overview', () => {
  test(
    'Items, payment, shipping and totals',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      // 1. Add Backpack and Bike Light, go through the cart and submit the standard data
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await loggedInInventory.openCart();
      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');
      await expect(page).toHaveURL('/checkout-step-two.html');

      const rows = cartPage.locators.cartItems;
      await expect(rows.getByTestId('item-quantity')).toHaveText(['1', '1']);
      await expect(rows.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
      await expect(rows.getByTestId('inventory-item-price')).toHaveText(['$29.99', '$9.99']);
      await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(0);

      await expect(page.getByTestId('payment-info-label')).toHaveText('Payment Information:');
      await expect(page.getByTestId('payment-info-value')).toHaveText('SauceCard #31337');
      await expect(page.getByTestId('shipping-info-label')).toHaveText('Shipping Information:');
      await expect(page.getByTestId('shipping-info-value')).toHaveText(
        'Free Pony Express Delivery!',
      );
      await expect(page.getByTestId('total-info-label')).toHaveText('Price Total');
      await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $39.98');
      await expect(page.getByTestId('tax-label')).toHaveText('Tax: $3.20');
      await expect(page.getByTestId('total-label')).toHaveText('Total: $43.18');
      await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
      await expect(checkoutPage.locators.finishButton).toBeVisible();
    },
  );
});
