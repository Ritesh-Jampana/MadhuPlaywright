import { expect, test } from '@playwright/test';
import { InventoryPage } from '../src/pages/inventory.page';
import { CartPage } from '../src/pages/cart.page';
import { CheckoutPage } from '../src/pages/checkout.page';
import { LoginPage } from '../src/pages/login.page';
import { toCents } from '../src/utils/price';

test('add backpack to the cart', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
});

test('logout from the application', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.logout();
  await expect(loginPage.locators.loginButton).toBeVisible();
});

test('empty the cart', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
  await inventoryPage.removeBackpackFromCart();
  await expect(inventoryPage.locators.cartBadge).toBeHidden();
});

test('sort products by price low to high', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortProductsBy('Price (low to high)');
  await expect(inventoryPage.locators.productPrices.first()).toHaveText('$7.99');
});

test('sort products by price high to low', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortProductsBy('Price (high to low)');
  await expect(inventoryPage.locators.productPrices.first()).toHaveText('$49.99');
});

test('complete purchase flow', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.locators.cartBadge).toHaveText('1');
  await inventoryPage.openCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.locators.cartItems).toHaveCount(1);
  await cartPage.checkout();
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.submitShippingInfo('Madhu', 'Kumar', '12345');
  await expect(checkoutPage.locators.checkoutSummary).toBeVisible();
  await checkoutPage.finish();
  await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
});

test(
  'sort products by price low to high and compare with sorted list',
  { tag: ['@regression'] },
  async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortProductsBy('Price (low to high)');
    await expect(inventoryPage.locators.productPrices).toHaveCount(6);
    const productPricesInCents = (await inventoryPage.locators.productPrices.allTextContents()).map(
      toCents,
    );
    expect(productPricesInCents).toEqual(productPricesInCents.toSorted((a, b) => a - b));
  },
);
