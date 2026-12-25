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

test.describe('Checkout information', () => {
  test(
    'Missing last name shows a last name error',
    { tag: ['@regression'] },
    async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
      await loggedInInventory.addBackpackToCart();
      await loggedInInventory.openCart();
      await cartPage.checkout();

      await checkoutPage.submitShippingInfo('Test', '', '12345');

      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(checkoutPage.locators.errorMessage).toHaveText('Error: Last Name is required');
      await expect(checkoutPage.locators.firstName).toHaveValue('Test');
      await expect(checkoutPage.locators.postalCode).toHaveValue('12345');

      await checkoutPage.submitShippingInfo('Test', '', '');

      await expect(checkoutPage.locators.postalCode).toHaveValue('');
      await expect(checkoutPage.locators.errorMessage).toHaveText('Error: Last Name is required');
    },
  );
});
