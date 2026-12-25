# SauceDemo Checkout Test Plan (cart to order confirmation)

## Application Overview

Scope: the web UI checkout on https://www.saucedemo.com, from the cart page through checkout information, overview, finish, order confirmation and Back Home. Standalone login, sorting, product-details and side-menu testing are out of scope.

**Starting state for every scenario:** a new browser context prepared by the seed file tests/seed.spec.ts (project chromium), which lands logged in on /inventory.html with an empty cart ("Cart, empty"). No scenario depends on another.

**Existing page objects to reuse:** InventoryPage (addBackpackToCart, openCart), CartPage (checkout), CheckoutPage (submitShippingInfo, finish). Elements with no page object yet are named by their visible label or data-test value. The test id attribute is data-test.

**Test data:** First Name "Test", Last Name "User", Zip/Postal Code "12345" ("the standard data").

**Catalogue prices:** Backpack $29.99; Bike Light $9.99; Bolt T-Shirt $15.99; Fleece Jacket $49.99; Onesie $7.99; Test.allTheThings() T-Shirt (Red) $15.99. Tax observed is 8% rounded to the cent.

**Existing automation:** no scenario below is fully automated. "Partly automated" means the test "complete purchase flow" in tests/inventory.spec.ts walks the same path but asserts less. Adding to the cart and the badge count are covered by tests/inventory.spec.ts and src/features/cart.feature; here they are only preconditions.

**Scenario mix:** 31 scenarios: 11 normal, 9 negative, 11 edge. The category is shown in each title.

## Suspected bugs

These are not treated as correct behaviour. Where a scenario lists a "Required" result, it is the assumed requirement (to be confirmed by the product owner) and the test is expected to fail today; mark it as a known failure with the bug id.

| Id    | Severity (proposed)   | Observed behaviour                                                                                                    | Scenario |
| ----- | --------------------- | --------------------------------------------------------------------------------------------------------------------- | -------- |
| BUG-1 | High                  | Checkout is allowed with an empty cart and finishes with "Thank you for your order!"; overview shows "Item total: $0" | 1.6      |
| BUG-2 | Medium                | Pressing Enter in any checkout information field goes to /cart.html (acts as Cancel) instead of submitting            | 2.10     |
| BUG-3 | Medium                | Whitespace-only values pass required-field validation                                                                 | 2.8      |
| BUG-4 | Medium                | Typing /checkout-step-two.html skips the information step and offers Finish                                           | 3.6      |
| BUG-5 | Low (may be intended) | "Generate PDF order" disappears after reloading the confirmation page                                                 | 4.5      |
| BUG-6 | Medium                | Browser Back after completion shows an empty overview with $0 totals and a Finish button                              | 4.6      |
| BUG-7 | Medium                | /checkout-complete.html shows the success message without any order                                                   | 4.7      |

## Other observations

- Direct loads of /cart.html, /checkout-step-one.html and the other inner pages log an HTTP 404 in the console although the page renders. Do not assert a 200 response status.
- Console also shows 401 errors from the third-party events.backtrace.io service; do not assert an error-free console.
- Empty item total is formatted "$0" while tax and total are "$0.00".
- No field has a maximum length or format check (see 2.9).

## Not verified

- Contents of the generated PDF (only the download and its file name were observed).
- Firefox, WebKit and mobile viewports.
- Concurrent tabs, double-clicking Finish, network failures and accessibility.

## Test Scenarios

### 1. 1. Cart as the checkout entry point

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1.1 [Normal] Cart lists the selected items (partly automated: tests/inventory.spec.ts)

**File:** `tests/checkout/cart-lists-items.spec.ts`

**Steps:**

1. From the seed state, add Sauce Labs Backpack, then Sauce Labs Bike Light. - expect: The cart badge shows 2
2. Open the cart (InventoryPage.openCart). - expect: URL is https://www.saucedemo.com/cart.html with title "Your Cart" and column headers QTY and Description - expect: Two rows in order: Sauce Labs Backpack, quantity 1, $29.99; Sauce Labs Bike Light, quantity 1, $9.99; each with a description and a Remove button - expect: Buttons "Continue Shopping" and "Checkout" are shown

#### 1.2. 1.2 [Normal] Continue Shopping keeps the cart

**File:** `tests/checkout/cart-continue-shopping.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light and open the cart. - expect: Two items are listed
2. Click "Continue Shopping". - expect: URL is /inventory.html - expect: Badge still shows 2 and both products show a Remove button

#### 1.3. 1.3 [Edge] Removing an item before checkout updates the overview

**File:** `tests/checkout/cart-remove-before-checkout.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light, open the cart and click Remove on the Backpack. - expect: Only Sauce Labs Bike Light ($9.99) remains - expect: Badge shows 1
2. Click Checkout (CartPage.checkout) and submit the standard data. - expect: Overview lists only Sauce Labs Bike Light - expect: "Item total: $9.99", "Tax: $0.80", "Total: $10.79"

#### 1.4. 1.4 [Edge] Removing every item leaves an empty cart

**File:** `tests/checkout/cart-remove-all.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light and open the cart. - expect: Two items are listed
2. Click Remove on both items. - expect: URL stays /cart.html with no item rows - expect: No badge; the cart button is labelled "Cart, empty" - expect: The Checkout button is still enabled (see 1.6 and BUG-1)

#### 1.5. 1.5 [Edge] Six items survive a reload of the cart

**File:** `tests/checkout/cart-reload-six-items.spec.ts`

**Steps:**

1. From the seed state, add all six products in this order: T-Shirt (Red), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack; open the cart. - expect: Six rows in the order they were added, each with quantity 1 - expect: Badge shows 6
2. Reload the page. - expect: Six rows and badge 6 remain

#### 1.6. 1.6 [Negative] Checkout with an empty cart (BUG-1)

**File:** `tests/checkout/empty-cart-checkout.spec.ts`

**Steps:**

1. From the seed state, open the cart without adding anything. - expect: No item rows; Checkout button is shown
2. Click Checkout. - expect: Required: the user stays on the cart and is told it is empty - expect: Observed (bug): URL becomes /checkout-step-one.html with no warning
3. Submit the standard data and, on the overview, click Finish. - expect: Required: no order can be placed - expect: Observed (bug): overview shows "Item total: $0", "Tax: $0.00", "Total: $0.00"; Finish leads to /checkout-complete.html with "Thank you for your order!"

### 2. 2. Checkout information

**Seed:** `tests/seed.spec.ts`

#### 2.1. 2.1 [Normal] Valid information proceeds to the overview (partly automated: tests/inventory.spec.ts)

**File:** `tests/checkout/info-valid.spec.ts`

**Steps:**

1. From the seed state, add Backpack, open the cart and click Checkout. - expect: URL is /checkout-step-one.html, title "Checkout: Your Information" - expect: Empty fields First Name, Last Name, Zip/Postal Code and buttons Cancel and Continue
2. Submit the standard data (CheckoutPage.submitShippingInfo). - expect: URL is /checkout-step-two.html, title "Checkout: Overview" - expect: No error message

#### 2.2. 2.2 [Normal] Cancel returns to the cart with items intact

**File:** `tests/checkout/info-cancel.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light, open the cart and click Checkout. - expect: Checkout information page is shown
2. Type "Test" in First Name and click Cancel. - expect: URL is /cart.html - expect: Both items listed, badge 2
3. Click Checkout again. - expect: All three fields are empty and no error is shown

#### 2.3. 2.3 [Negative] All fields empty

**File:** `tests/checkout/info-all-empty.spec.ts`

**Steps:**

1. From the seed state, add Backpack, go to checkout information and click Continue. - expect: URL stays /checkout-step-one.html - expect: Alert reads exactly "Error: First Name is required" - expect: All three fields show an error icon

#### 2.4. 2.4 [Negative] First Name missing

**File:** `tests/checkout/info-missing-first-name.spec.ts`

**Steps:**

1. From the seed state, add Backpack and go to checkout information. Enter Last Name "User" and Zip "12345", then click Continue. - expect: URL stays /checkout-step-one.html - expect: Alert "Error: First Name is required" - expect: "User" and "12345" remain in their fields

#### 2.5. 2.5 [Negative] Last Name missing

**File:** `tests/checkout/info-missing-last-name.spec.ts`

**Steps:**

1. From the seed state, add Backpack and go to checkout information. Enter First Name "Test" and Zip "12345", then click Continue. - expect: URL stays /checkout-step-one.html - expect: Alert "Error: Last Name is required" - expect: "Test" and "12345" remain
2. Clear Zip, keep only First Name "Test", and click Continue. - expect: Alert is still "Error: Last Name is required" (only the first missing field is reported)

#### 2.6. 2.6 [Negative] Zip/Postal Code missing

**File:** `tests/checkout/info-missing-zip.spec.ts`

**Steps:**

1. From the seed state, add Backpack and go to checkout information. Enter First Name "Test" and Last Name "User", then click Continue. - expect: URL stays /checkout-step-one.html - expect: Alert "Error: Postal Code is required" - expect: "Test" and "User" remain

#### 2.7. 2.7 [Negative] Error message can be dismissed

**File:** `tests/checkout/info-dismiss-error.spec.ts`

**Steps:**

1. From the seed state, add Backpack, go to checkout information and click Continue with empty fields. - expect: Alert "Error: First Name is required" with a "Dismiss error" button
2. Click "Dismiss error". - expect: The alert and the field error icons disappear - expect: URL stays /checkout-step-one.html

#### 2.8. 2.8 [Edge] Whitespace-only values (BUG-3)

**File:** `tests/checkout/info-whitespace.spec.ts`

**Steps:**

1. From the seed state, add Backpack and go to checkout information. Enter three spaces in each field and click Continue. - expect: Required: URL stays /checkout-step-one.html and "Error: First Name is required" is shown - expect: Observed (bug): no error; URL becomes /checkout-step-two.html

#### 2.9. 2.9 [Edge] Long values, special characters and non-numeric postal code are accepted

**File:** `tests/checkout/info-unusual-values.spec.ts`

**Steps:**

1. From the seed state, add Backpack, go to checkout information and submit First Name of 500 letters A, Last Name of 500 letters B, Zip of 100 digits 9. - expect: Observed: URL becomes /checkout-step-two.html with no error (no length limit; confirm whether one is wanted)
2. Return to /checkout-step-one.html and submit First Name "<b>x</b>", Last Name "O'Brien-Zoë", Zip "SW1A 1AA". - expect: URL becomes /checkout-step-two.html with no error
3. Return to /checkout-step-one.html and submit First Name "1234", Last Name "!@#$", Zip "abcde". - expect: Observed: accepted and URL becomes /checkout-step-two.html (no format check; confirm whether one is wanted)

#### 2.10. 2.10 [Edge] Enter key submits the form (BUG-2)

**File:** `tests/checkout/info-enter-key.spec.ts`

**Steps:**

1. From the seed state, add Backpack, go to checkout information, type the standard data and press Enter while in Zip/Postal Code. - expect: Required: URL becomes /checkout-step-two.html - expect: Observed (bug): URL becomes /cart.html and the typed data is lost
2. Repeat from checkout information, pressing Enter in First Name, then again in Last Name. - expect: Required: the form is submitted - expect: Observed (bug): each returns to /cart.html

#### 2.11. 2.11 [Edge] Reload and browser Back clear the entered data

**File:** `tests/checkout/info-reload-and-back.spec.ts`

**Steps:**

1. From the seed state, add Backpack, go to checkout information, type "Test" in First Name and reload. - expect: URL stays /checkout-step-one.html, fields are empty, no error
2. Submit the standard data, then use browser Back. - expect: URL is /checkout-step-one.html and all three fields are empty
3. Use browser Forward. - expect: URL is /checkout-step-two.html and "Total: $32.39"

### 3. 3. Checkout overview

**Seed:** `tests/seed.spec.ts`

#### 3.1. 3.1 [Normal] Items, payment, shipping and totals

**File:** `tests/checkout/overview-details.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light, go through the cart and submit the standard data. - expect: URL is /checkout-step-two.html - expect: Rows: 1 Sauce Labs Backpack $29.99; 1 Sauce Labs Bike Light $9.99; no Remove buttons - expect: "Payment Information:" followed by "SauceCard #31337" - expect: "Shipping Information:" followed by "Free Pony Express Delivery!" - expect: "Price Total", "Item total: $39.98", "Tax: $3.20", "Total: $43.18" - expect: Cancel and Finish buttons are shown

#### 3.2. 3.2 [Normal] Item total and tax for each single product (data-driven)

**File:** `tests/checkout/overview-tax-single-item.spec.ts`

**Steps:**

1. Run once per product, each from a fresh seed state: add only that product, go through checkout with the standard data. - expect: Backpack: Item total $29.99, Tax $2.40, Total $32.39 - expect: Bike Light: $9.99, $0.80, $10.79 - expect: Bolt T-Shirt: $15.99, $1.28, $17.27 - expect: Fleece Jacket: $49.99, $4.00, $53.99 - expect: Onesie: $7.99, $0.64, $8.63 - expect: T-Shirt (Red): $15.99, $1.28, $17.27

#### 3.3. 3.3 [Edge] Totals with all six products

**File:** `tests/checkout/overview-all-items.spec.ts`

**Steps:**

1. From the seed state, add all six products and go through checkout with the standard data. - expect: Six rows, each quantity 1, in the order added - expect: "Item total: $129.94", "Tax: $10.40", "Total: $140.34"

#### 3.4. 3.4 [Normal] Cancel on the overview returns to inventory and keeps the cart

**File:** `tests/checkout/overview-cancel.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light and reach the overview with the standard data. - expect: "Total: $43.18"
2. Click Cancel. - expect: URL is /inventory.html (not the cart) - expect: Badge 2; both products show Remove
3. Open the cart. - expect: Both items are still listed

#### 3.5. 3.5 [Edge] Reload keeps the overview

**File:** `tests/checkout/overview-reload.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light, reach the overview and reload. - expect: URL stays /checkout-step-two.html - expect: Same two items, badge 2, "Total: $43.18"

#### 3.6. 3.6 [Negative] Direct URL to the overview skips the information step (BUG-4)

**File:** `tests/checkout/overview-direct-url.spec.ts`

**Steps:**

1. From the seed state, add Backpack and navigate straight to /checkout-step-two.html. - expect: Required: redirect to /checkout-step-one.html - expect: Observed (bug): overview is shown with the Backpack, "Total: $32.39" and a Finish button
2. In a fresh seed state with an empty cart, navigate straight to /checkout-step-two.html. - expect: Required: redirect to the cart or inventory - expect: Observed (bug, see BUG-1): "Item total: $0", "Total: $0.00" and a Finish button

### 4. 4. Finish, confirmation and Back Home

**Seed:** `tests/seed.spec.ts`

#### 4.1. 4.1 [Normal] Finish shows the order confirmation (partly automated: tests/inventory.spec.ts)

**File:** `tests/checkout/complete-confirmation.spec.ts`

**Steps:**

1. From the seed state, add Backpack and reach the overview with the standard data; click Finish (CheckoutPage.finish). - expect: URL is /checkout-complete.html, title "Checkout: Complete!" - expect: Heading "Thank you for your order!" - expect: Text "Your order has been dispatched, and will arrive just as fast as the pony can get there!" - expect: Buttons "Back Home" and "Generate PDF order" - expect: No cart badge

#### 4.2. 4.2 [Normal] Back Home returns to inventory

**File:** `tests/checkout/complete-back-home.spec.ts`

**Steps:**

1. From the seed state, complete an order for the Backpack with the standard data, then click "Back Home". - expect: URL is /inventory.html, title "Products" - expect: No badge; all six products show "Add to cart"

#### 4.3. 4.3 [Normal] Cart is empty after completion

**File:** `tests/checkout/complete-cart-cleared.spec.ts`

**Steps:**

1. From the seed state, add Backpack and Bike Light and complete the order. - expect: Confirmation page with no cart badge
2. Navigate to /cart.html. - expect: No item rows and no badge

#### 4.4. 4.4 [Normal] Generate PDF order downloads a file

**File:** `tests/checkout/complete-pdf.spec.ts`

**Steps:**

1. From the seed state, complete an order for the Backpack and click "Generate PDF order". - expect: A download starts, named swag-labs-order-YYYY-MM-DD_HH-MM-SS.pdf (observed example: swag-labs-order-2026-12-25_05-43-06.pdf) - expect: URL stays /checkout-complete.html - expect: PDF contents: unverified

#### 4.5. 4.5 [Edge] Reloading the confirmation page (BUG-5)

**File:** `tests/checkout/complete-reload.spec.ts`

**Steps:**

1. From the seed state, complete an order for the Backpack, then reload. - expect: URL stays /checkout-complete.html with "Thank you for your order!" and "Back Home" - expect: No cart badge - expect: Required (to be confirmed): "Generate PDF order" is still available - expect: Observed: the "Generate PDF order" button is gone

#### 4.6. 4.6 [Edge] Browser Back after completion (BUG-6)

**File:** `tests/checkout/complete-browser-back.spec.ts`

**Steps:**

1. From the seed state, complete an order for the Backpack, then use browser Back. - expect: The order's items are not restored to the cart (no badge) - expect: Required: no second order can be submitted (redirect to inventory or cart) - expect: Observed (bug): /checkout-step-two.html with no items, "Item total: $0", "Total: $0.00" and a Finish button

#### 4.7. 4.7 [Negative] Direct URL to the confirmation without an order (BUG-7)

**File:** `tests/checkout/complete-direct-url.spec.ts`

**Steps:**

1. From the seed state, navigate straight to /checkout-complete.html. - expect: Required: redirect away, with no success message - expect: Observed (bug): "Thank you for your order!" and "Back Home" are shown (no PDF button)

#### 4.8. 4.8 [Negative] Checkout pages are blocked without a session

**File:** `tests/checkout/signed-out-access.spec.ts`

**Steps:**

1. From the seed state, clear the browser context cookies (no typing of credentials), then navigate to /cart.html. - expect: URL is https://www.saucedemo.com/ - expect: Error "Epic sadface: You can only access '/cart.html' when you are logged in."
2. Navigate in turn to /checkout-step-one.html, /checkout-step-two.html and /checkout-complete.html. - expect: Each lands on https://www.saucedemo.com/ with the same message naming the requested path
