# Playwright test selection

## 1. `--grep` and `--grep-invert`

`--grep` runs tests whose title or tag matches the provided pattern. `--grep-invert`
does the opposite: it excludes tests that match. For example, `--grep "@regression"`
selects regression tests, while `--grep-invert "@smoke"` runs tests that are not tagged
as smoke.

## 2. Smoke and regression browser coverage

Smoke tests cover a few important user flows, so running them on Chromium gives quick
feedback during development. Regression tests are broader and run on Chromium, Firefox,
and WebKit to catch browser-specific problems before a release.

## 3. `--list`

`--list` discovers and prints the tests that match the command without running them.
Using it before a long run confirms that the tags and filters selected the expected
tests, helping catch missing coverage or an unexpectedly broad run early.

## PowerShell quoting

Quote tags that start with `@` in PowerShell so they are passed as literal text rather
than being parsed as PowerShell syntax. For example:

```powershell
npm test -- --grep "@regression" --list
npm test -- --grep-invert "@smoke" --list
```

## Debugging tools

**UI Mode**: it opens in UI playwright window where i can select the test to run

**Inspector**: I can inspect the element by using pick locator to see if the element changed and suggest option by playwright

**Trace**: I can see each action step by step, with a snapshot of the page before and after, plus network and console. It's not a video; I can inspect the DOM in the snapshots.

**Test passes locally, fails in CI. My first 3 steps:**

1. Download the `playwright-report` artifact from the CI run and open it with `npx playwright show-report`. Open the failed test's trace from the report.
2. Compare what differs in CI: headless mode, browser and OS, workers, retries, timing, `BASE_URL`, and test data.
3. Reproduce with CI settings in PowerShell:

   ```powershell
   $env:CI = 'true'
   npm test -- --workers=1
   Remove-Item Env:CI
   ```
