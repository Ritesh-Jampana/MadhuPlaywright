// spec: specs/checkout.plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '../../src/fixtures/sauceFixtures';

const products = [
  {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
    itemTotal: '$29.99',
    tax: '$2.40',
    total: '$32.39',
  },
  {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
    itemTotal: '$9.99',
    tax: '$0.80',
    total: '$10.79',
  },
  {
    name: 'Sauce Labs Bolt T-Shirt',
    id: 'sauce-labs-bolt-t-shirt',
    itemTotal: '$15.99',
    tax: '$1.28',
    total: '$17.27',
  },
  {
    name: 'Sauce Labs Fleece Jacket',
    id: 'sauce-labs-fleece-jacket',
    itemTotal: '$49.99',
    tax: '$4.00',
    total: '$53.99',
  },
  {
    name: 'Sauce Labs Onesie',
    id: 'sauce-labs-onesie',
    itemTotal: '$7.99',
    tax: '$0.64',
    total: '$8.63',
  },
  {
    name: 'Test.allTheThings() T-Shirt (Red)',
    id: 'test.allthethings()-t-shirt-(red)',
    itemTotal: '$15.99',
    tax: '$1.28',
    total: '$17.27',
  },
];

test.describe('Checkout overview', () => {
  for (const { name, id, itemTotal, tax, total } of products) {
    test(
      `Item total and tax for a single ${name}`,
      { tag: ['@regression'] },
      async ({ page, loggedInInventory, cartPage, checkoutPage }) => {
        // 1. From a fresh seed state, add only this product and go through checkout
        await page.getByTestId(`add-to-cart-${id}`).click();
        await loggedInInventory.openCart();
        await cartPage.checkout();
        await checkoutPage.submitShippingInfo('Test', 'User', '12345');
        await expect(cartPage.locators.cartItems.getByTestId('inventory-item-name')).toHaveText([
          name,
        ]);
        await expect(page.getByTestId('subtotal-label')).toHaveText(`Item total: ${itemTotal}`);
        await expect(page.getByTestId('tax-label')).toHaveText(`Tax: ${tax}`);
        await expect(page.getByTestId('total-label')).toHaveText(`Total: ${total}`);
      },
    );
  }
});
