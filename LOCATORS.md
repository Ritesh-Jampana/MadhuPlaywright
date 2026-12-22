# Locators

How this project finds elements on the page, and the rules to follow when you add new ones.

## Where locators live

```
src/
  locators/   one class per page, holding only Locator fields: <page>.locators.ts
  pages/      one Page Object per page, holding the actions: <page>.page.ts
tests/        specs that use the Page Objects
```

- A locators class takes `page` in its constructor and builds every `Locator` there.
- A page class creates its locators once, in its constructor, and exposes them as
  `public readonly locators`, so tests can assert on elements without repeating selectors.
- Tests never write raw selectors for elements that belong to a page class. They either call a
  page action (`loginPage.login(...)`) or use `loginPage.locators.<name>`.

## Which locator to use

Pick the first option in this list that works. These locate elements the way a user sees them,
so they survive markup and styling changes.

| Priority | Method                      | Use for                                     |
| -------- | --------------------------- | ------------------------------------------- |
| 1        | `getByRole(role, { name })` | Buttons, links, headings, checkboxes        |
| 2        | `getByLabel(text)`          | Form fields that have a `<label>`           |
| 3        | `getByPlaceholder(text)`    | Form fields with no label, only placeholder |
| 4        | `getByText(text)`           | Non-interactive text                        |
| 5        | `getByTestId(id)`           | When nothing above is unique or stable      |
| 6        | `locator('css')`            | Last resort; explain why in a comment       |

Avoid XPath, `nth()` and long CSS chains (`div > div:nth-child(3) span`). They break as soon as
the page layout changes.

### Test IDs in SauceDemo

SauceDemo marks elements with `data-test="..."`, not Playwright's default `data-testid`.
`playwright.config.ts` sets `testIdAttribute: 'data-test'`, so `getByTestId('title')` matches
`<span data-test="title">`.

## Current locators

### `LoginPageLocators` ([src/locators/login.locators.ts](src/locators/login.locators.ts))

| Field         | Locator                                  |
| ------------- | ---------------------------------------- |
| `username`    | `getByPlaceholder('Username')`           |
| `password`    | `getByPlaceholder('Password')`           |
| `loginButton` | `getByRole('button', { name: 'Login' })` |

Used by `LoginPage` ([src/pages/login.page.ts](src/pages/login.page.ts)).

## Adding a locators class for a new page

1. Create `src/locators/<page>.locators.ts`:

   ```ts
   import type { Locator, Page } from '@playwright/test';

   export class InventoryPageLocators {
     readonly title: Locator;
     readonly cartLink: Locator;

     constructor(page: Page) {
       this.title = page.getByTestId('title');
       this.cartLink = page.getByTestId('shopping-cart-link');
     }
   }
   ```

2. Create `src/pages/<page>.page.ts` and build the locators in its constructor:

   ```ts
   import type { Page } from '@playwright/test';
   import { InventoryPageLocators } from '../locators/inventory.locators';

   export class InventoryPage {
     public readonly locators: InventoryPageLocators;

     constructor(private readonly page: Page) {
       this.locators = new InventoryPageLocators(page);
     }

     async openCart(): Promise<void> {
       await this.locators.cartLink.click();
     }
   }
   ```

3. Add the new fields to the "Current locators" section above.
4. Run `npm run typecheck`, `npm run lint` and `npm run format` before you commit.

## Naming

- Name fields after what the element is, not how it is found: `loginButton`, not `loginBtnCss`.
- Use camelCase, and keep the same name the page uses on screen where possible.
- Files: `<page>.locators.ts` and `<page>.page.ts`. Classes: `<Page>PageLocators` and `<Page>Page`.

## Finding a locator

Run `npx playwright codegen https://www.saucedemo.com` and click an element; Playwright suggests a
locator using the same priority order as the table above. Use its suggestion as a starting point
and rename the field to fit the naming rules.
