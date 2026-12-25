import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixtures/bddFixtures';

const { Given, When, Then } = createBdd(test);

Given('I am logged in as a standard user', async ({ loggedInInventory }) => {
  await expect(loggedInInventory.locators.title).toHaveText('Products');
});

When('I add the backpack to the cart', async ({ loggedInInventory }) => {
  await loggedInInventory.addBackpackToCart();
});

Then('the cart badge shows {string}', async ({ loggedInInventory }, count: string) => {
  await expect(loggedInInventory.locators.cartBadge).toHaveText(count);
});
