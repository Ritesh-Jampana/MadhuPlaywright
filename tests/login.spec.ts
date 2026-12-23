import { expect, test } from '@playwright/test';
import { InventoryPage } from '../src/pages/inventory.page';
import { LoginPage } from '../src/pages/login.page';

test('logs in with valid credentials', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  const inventoryPage = new InventoryPage(page);
  await expect(inventoryPage.locators.title).toHaveText('Products');
  await expect(page).toHaveURL(/inventory\.html/);
});

test('wrong password shows an error', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce1');
  await expect(loginPage.locators.errorMessage).toContainText('Username and password do not match');
});

test('dismiss error message', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce1');
  await expect(loginPage.locators.errorMessage).toBeVisible();
  await loginPage.dismissError();
  await expect(loginPage.locators.errorMessage).toBeHidden();
});

test('locked-out user sees an error', { tag: ['@regression'] }, async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.locators.errorMessage).toContainText(
    'Sorry, this user has been locked out',
  );
});
