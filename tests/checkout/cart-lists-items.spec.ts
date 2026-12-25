// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

test.describe('Cart as the checkout entry point', () => {
  test(
    'Cart lists the selected items',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage }) => {
      // 1. From the seed state, add Sauce Labs Backpack, then Sauce Labs Bike Light
      await loggedInInventory.addBackpackToCart();
      await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
      await expect(loggedInInventory.locators.cartBadge).toHaveText('2');

      // 2. Open the cart
      await loggedInInventory.openCart();
      await expect(page).toHaveURL('/cart.html');
      await expect(page.getByTestId('title')).toHaveText('Your Cart');
      await expect(page.getByTestId('cart-quantity-label')).toHaveText('QTY');
      await expect(page.getByTestId('cart-desc-label')).toHaveText('Description');

      const rows = cartPage.locators.cartItems;
      await expect(rows).toHaveCount(2);
      await expect(rows.getByTestId('inventory-item-name')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
      await expect(rows.getByTestId('item-quantity')).toHaveText(['1', '1']);
      await expect(rows.getByTestId('inventory-item-price')).toHaveText(['$29.99', '$9.99']);
      await expect(rows.getByTestId('inventory-item-desc')).toHaveText([/\S/, /\S/]);
      await expect(rows.getByRole('button', { name: 'Remove' })).toHaveCount(2);
      await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
      await expect(cartPage.locators.checkoutButton).toBeVisible();
    },
  );
});
