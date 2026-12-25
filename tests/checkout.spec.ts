import { expect, test } from '../src/fixtures/sauceFixtures';

test.describe('Cart checkout', () => {
  test(
    'Removing an item before checkout updates the overview',
    { tag: ['@regression'] },
    async ({ loggedInInventory, cartPage, checkoutPage }) => {
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.addBikeLightToCart();
      await loggedInInventory.openCart();

      await expect(cartPage.locators.cartItems).toHaveCount(2);
      await cartPage.removeBackpackFromCart();

      await expect(cartPage.locators.cartItems).toHaveCount(1);
      await expect(cartPage.locators.cartItems).toContainText('Sauce Labs Bike Light');
      await expect(cartPage.locators.cartItems).not.toContainText('Sauce Labs Backpack');
      await expect(loggedInInventory.locators.cartBadge).toHaveText('1');

      await cartPage.checkout();
      await checkoutPage.submitShippingInfo('Test', 'User', '12345');

      await expect(checkoutPage.locators.checkoutSummary).toContainText('Sauce Labs Bike Light');
      await expect(checkoutPage.locators.checkoutSummary).not.toContainText('Sauce Labs Backpack');
      await expect(checkoutPage.locators.checkoutSummary).toContainText('Item total: $9.99');
      await expect(checkoutPage.locators.checkoutSummary).toContainText('Tax: $0.80');
      await expect(checkoutPage.locators.checkoutSummary).toContainText('Total: $10.79');
    },
  );
});
