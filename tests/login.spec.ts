import { expect, test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';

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
  await expect(loginPage.locators.errorMessage).toContainText('Sorry, this user has been locked out');
});
