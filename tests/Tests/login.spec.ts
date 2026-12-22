import { expect, test } from '@playwright/test';
import { LoginPageFunctions } from '../Functions/LoginPageFunctions';

test('logs in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPageFunctions(page);

  await page.goto('/');
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html/);
});
