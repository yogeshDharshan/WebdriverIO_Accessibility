# WebdriverIO + axe-core — Accessibility Testing

Accessibility tests for [the-internet](https://the-internet.herokuapp.com),
using WebdriverIO, axe-core and the Page Object Model.

## Run it

```bash
npm install
npm test
```

One file at a time:

```bash
npx wdio run ./wdio.conf.js --spec test/specs/login.e2e.js
```

Tests run headless. Remove `--headless=new` from `wdio.conf.js` to watch them.

## Project structure

```
test/
├── base/       base.page.js - the actions every page shares
├── pages/      how to use a page    (one file per page)
└── specs/      what to check        (one file per page)
```

`pages/` and `specs/` mirror each other:

| Page object | Test |
| --- | --- |
| `pages/login.page.js` | `specs/login.e2e.js` |
| `pages/checkboxes.page.js` | `specs/checkboxes.e2e.js` |
| `pages/dropdown.page.js` | `specs/dropdown.e2e.js` |
| `pages/tables.page.js` | `specs/tables.e2e.js` |

Two rules:

- A **page object** has the selectors and actions. It never checks anything.
- A **spec** does the checking. It never contains a selector.

`base/base.page.js` sits apart because it is not a page. Every page object
`extends BasePage` and gets these five actions from it:

| Action | What it does |
| --- | --- |
| `open()` | go to this page's URL |
| `click(element)` | wait for something, then click it |
| `setValue(element, text)` | wait for a field, then type in it |
| `scan()` | run axe on the page and return what it found |
| `printViolations(results)` | print the problems to the console |

## Every test is the same four steps

```js
it('should have no problems after logging in', async () => {

    // 1. Open the page
    await LoginPage.open();

    // 2. Use the page
    await LoginPage.login('tomsmith', 'SuperSecretPassword!');

    // 3. Scan it with axe
    const results = await LoginPage.scan();

    // 4. Check what axe found
    await expect(results.violations).toEqual([]);
});
```

Step 2 matters most. `scan()` only sees the page as it looks at that moment, so
to test the page you get *after* logging in, you have to log in first.

## What the tests find

Two of the four pages really are broken, so you get to see real findings:

| Page | What axe finds |
| --- | --- |
| `/login` | nothing |
| `/tables` | nothing |
| `/checkboxes` | `label` — the checkboxes have no labels |
| `/dropdown` | `select-name` — nothing says what the dropdown is for |

Those two specs check for the problem that is there, so the tests stay useful
instead of failing forever:

```js
const brokenRules = results.violations.map((violation) => violation.id);
await expect(brokenRules).toEqual(['label']);
```

If anything *else* breaks on the page, the list stops matching and the test
fails.

## Two workarounds you will notice

`@axe-core/webdriverio` has not caught up with WebdriverIO 10, so two things
look odd:

**1. `wdio.conf.js` has a `before` hook** that puts back
`browser.executeAsync()`, a command WebdriverIO 10 removed but the adapter
still calls. Without it, every scan fails.

**2. `base.page.js` loads the adapter with `createRequire`** instead of a
normal import. The adapter's ESM build finds axe-core by parsing a file path
out of an error stack, which produces a doubled drive letter on Windows
(`d:\d:\...`) and fails with `Cannot find module 'axe-core'`. The CommonJS
build uses a plain `require.resolve()` and works.

Both can go once the adapter supports WebdriverIO 10.

## Finally

axe-core only finds the problems a machine can check. Keyboard order, focus
handling and whether a label actually makes sense still need a person to try
the page.
