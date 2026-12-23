import test, { expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { InventoryPage } from '../src/pages/inventory.page';
import { CartPage } from '../src/pages/cart.page';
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

test('sort products by price low to high', async ({ page }) => {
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
  await inventoryPage.openCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.locators.cartItems).toHaveCount(1);
  await cartPage.checkout();
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCheckoutForm('Madhu', 'Kumar', '12345');
  await expect(checkoutPage.locators.checkoutSummary).toBeVisible();
  await checkoutPage.clickFinishButton();
  await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
});

test('sort products by price high to low', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortProductsBy('Price (high to low)');
  await expect(inventoryPage.locators.productPrices.first()).toHaveText('$49.99');
});
