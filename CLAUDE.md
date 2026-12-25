# Framework rules

## Where code goes

- Locators: only in `src/locators/*.locators.ts`
- Actions (click, fill, select): only in `src/pages/*.page.ts`
- Assertions (`expect`): only in test files

## Locators

- Read `LOCATORS.md` first and follow its priority order and naming rules
- Use a lower option only when the ones above it are not unique or stable,
  and tell me why
- Each locator must match exactly one element, unless it is a list

## Test files

- Put related tests together in one spec file per feature:
  login in `tests/login.spec.ts`, product list in `tests/inventory.spec.ts`,
  cart in `tests/cart.spec.ts`, checkout in `tests/checkout.spec.ts`
- Inside a file, group tests with `test.describe`, one group per screen
- If a test does not fit any existing file, suggest a new spec file and ask me
- Never create one file per test

## Before writing code

- Read the existing locators, pages and fixtures, and reuse them
- Import `test` and `expect` from `src/fixtures/sauceFixtures`

## Do not

- Change or rename existing code. Only add new lines to existing classes
- Create new files in `src` without asking me
- Use `page.getBy...`, `page.locator` or `waitForTimeout` in a test
- Change an expected value to make a test pass

## Always

- Tag every UI test `@regression`. Add `@smoke` only if I ask. Never invent new tags
- Write test titles in plain English, without plan numbers
- Show me the code and wait for my approval before saving
