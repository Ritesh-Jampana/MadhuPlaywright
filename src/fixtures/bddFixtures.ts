import { mergeTests } from '@playwright/test';
import { test as bddTest } from 'playwright-bdd';
import { test as sauceTest } from './sauceFixtures';

export const test = mergeTests(bddTest, sauceTest);
export { expect } from '@playwright/test';
