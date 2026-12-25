import { expect, test } from '../src/fixtures/sauceFixtures';

test('seed', { tag: ['@seed'] }, async ({ loggedInInventory }) => {
  await expect(loggedInInventory.locators.title).toHaveText('Products');
});
