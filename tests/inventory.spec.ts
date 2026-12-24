import { expect, test } from '../src/fixtures/sauceFixtures';
import { toCents } from '../src/utils/price';

test(
  'add backpack to the cart',
  { tag: ['@smoke', '@regression'] },
  async ({ loggedInInventory }) => {
    await loggedInInventory.addBackpackToCart();
    await expect(loggedInInventory.locators.cartBadge).toHaveText('1');
  },
);

test(
  'logout from the application',
  { tag: ['@regression'] },
  async ({ loginPage, loggedInInventory }) => {
    await loggedInInventory.logout();
    await expect(loginPage.locators.loginButton).toBeVisible();
  },
);

test('empty the cart', { tag: ['@regression'] }, async ({ loggedInInventory }) => {
  await loggedInInventory.addBackpackToCart();
  await expect(loggedInInventory.locators.cartBadge).toHaveText('1');
  await loggedInInventory.removeBackpackFromCart();
  await expect(loggedInInventory.locators.cartBadge).toBeHidden();
});

test(
  'sort products by price high to low',
  { tag: ['@regression'] },
  async ({ loggedInInventory }) => {
    await loggedInInventory.sortProductsBy('Price (high to low)');
    await expect(loggedInInventory.locators.productPrices.first()).toHaveText('$49.99');
    await expect(loggedInInventory.locators.productPrices).toHaveCount(6);
    const productPricesInCents = (
      await loggedInInventory.locators.productPrices.allTextContents()
    ).map(toCents);
    expect(productPricesInCents).toEqual(productPricesInCents.toSorted((a, b) => b - a));
  },
);

test(
  'complete purchase flow',
  { tag: ['@smoke', '@regression'] },
  async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addBackpackToCart();
    await expect(loggedInInventory.locators.cartBadge).toHaveText('1');
    await loggedInInventory.openCart();
    await expect(cartPage.locators.cartItems).toHaveCount(1);
    await cartPage.checkout();
    await checkoutPage.submitShippingInfo('Madhu', 'Kumar', '12345');
    await expect(checkoutPage.locators.checkoutSummary).toBeVisible();
    await checkoutPage.finish();
    await expect(checkoutPage.locators.thankYouMessage).toBeVisible();
  },
);

test(
  'sort products by price low to high and compare with sorted list',
  { tag: ['@regression'] },
  async ({ loggedInInventory }) => {
    await loggedInInventory.sortProductsBy('Price (low to high)');
    await expect(loggedInInventory.locators.productPrices).toHaveCount(6);
    const productPricesInCents = (
      await loggedInInventory.locators.productPrices.allTextContents()
    ).map(toCents);
    expect(productPricesInCents).toEqual(productPricesInCents.toSorted((a, b) => a - b));
  },
);
