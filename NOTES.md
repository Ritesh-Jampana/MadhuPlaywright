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
