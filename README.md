# Final Playwright Task

Automate four Module 2 scenarios against [Practice Software Testing](https://practicesoftwaretesting.com/) with JavaScript and Playwright Test.

## Set up and run

Use Node.js 20 or later. Open a terminal in this project folder and run:

```sh
npm ci
npm run install:browsers
npm test
npm run report
```

The full suite runs four scenarios in each of three browser projects for 12 test cases. To select one browser:

```sh
npm test -- --project=chrome
npm test -- --project=firefox
npm test -- --project=webkit
```

The tests require access to the public Toolshop demo. Chrome uses the Google Chrome channel, Firefox uses Playwright's bundled browser, and the WebKit project exercises Safari's browser engine.

## Project files

| File | Purpose |
| --- | --- |
| `package.json` | Declares the pinned Playwright Test dependency and the browser installation, test, and report scripts. |
| `package-lock.json` | Records the exact dependency graph for reproducible installs with `npm ci`. |
| `playwright.config.js` | Sets the Toolshop base URL, browser projects, headless mode, two parallel workers, and one retry after the first attempt. The list reporter prints terminal results, and the HTML reporter provides a browsable report. |
| `tests/toolshop.spec.js` | Runs exact product search, verifies product details, adds one product to an empty basket, and checks rejection of a wrong password. Playwright provides a fresh browser context for each test. The tests use Toolshop's `data-test` hooks and accessible roles. |
| `module-2.feature` | Contains all eight Module 2 Gherkin scenarios. Each has at least four steps and uses `Given`, `When`, and `Then`. The `@automated` scenarios map to the four JavaScript tests by title. |
| `.gitignore` | Excludes dependencies, test artifacts, and generated HTML reports from Git. |

Start with [the four automated tests](tests/toolshop.spec.js) or open [the Module 2 text solution](module-2.feature). For the assignment's Answer field, push the solution branch and use its pull-request URL.
