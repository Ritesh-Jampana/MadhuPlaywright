import { expect, test } from '@playwright/test';
import { toCents } from '../../src/utils/price';

const validPrices = [
  { price: '$29.99', cents: 2999 },
  { price: '$7.99', cents: 799 },
  { price: '$0.05', cents: 5 },
  { price: '$0.00', cents: 0 },
  { price: '$1299.00', cents: 129900 },
];

for (const { price, cents } of validPrices) {
  test(`toCents converts "${price}" to ${cents}`, { tag: ['@regression'] }, () => {
    expect(toCents(price)).toBe(cents);
  });
}

const invalidPrices = [
  '',
  '29.99',
  '$5',
  '$5.9',
  '$5.999',
  '$1,299.00',
  '-$5.00',
  ' $29.99',
  '$29.99 ',
  'free',
];

for (const price of invalidPrices) {
  test(`toCents rejects "${price}"`, { tag: ['@regression'] }, () => {
    expect(() => toCents(price)).toThrow(`Invalid price: ${price}`);
  });
}
