import { expect, test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';

test('logs in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('validate wrong credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce1');
  await expect(loginPage.locators.errorMessage).toContainText('Username and password do not match');
});

test('dismiss error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce1');
  await expect(loginPage.locators.errorMessage).toBeVisible();
  await loginPage.locators.crossIconOnErrorMessage.click();
  await expect(loginPage.locators.errorMessage).toBeHidden();
});
