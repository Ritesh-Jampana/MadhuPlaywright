import { expect, test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { InventoryPage } from '../src/pages/inventory.page';

test('logs in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('shows error message with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.invalidLogin('locked_out_user', 'secret_sauce');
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
  await expect(inventoryPage.locators.cartButton).toHaveAccessibleName('Cart, 1 items');
});

test('logout from the application', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.logout();
  await expect(page).toHaveURL('https://www.saucedemo.com');
});
