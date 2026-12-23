import test, { expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { InventoryPage } from '../src/pages/inventory.page';
import { CheckoutPage } from '../src/pages/checkout.page';

test('locked-out user sees an error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.locators.errorMessage).toContainText(
    'Sorry, this user has been locked out',
  );
});

test('add back pack to the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackPackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
});

test('logout from the application', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.logout();
  await expect(loginPage.locators.loginButton).toBeVisible();
});

test('empty the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackPackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
  await inventoryPage.removeBackPackFromCart();
  await expect(inventoryPage.locators.cartBadge).toBeHidden();
});

test('sort products by price', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortProductsBy('Price (low to high)');
  await expect(inventoryPage.locators.productPrices.first()).toHaveText('$7.99');
});

test('complete purchase flow', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackPackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
  await inventoryPage.gotoCartAndCheckout();
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCheckoutForm('Madhu', 'Kumar', '12345');
  await expect(page.getByTestId('checkout-summary-container')).toBeVisible();
  await checkoutPage.clickFinishButton();
  await expect(page.getByText('THANK YOU FOR YOUR ORDER')).toBeVisible();
});
