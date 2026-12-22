# Final Playwright Task

Automate four Module 2 scenarios against [Practice Software Testing](https://practicesoftwaretesting.com/) with JavaScript and Playwright Test.

## Set up and run

Use Node.js 20 or later. Open a terminal in this project folder and run:

```sh
npm install
npm run install:browsers
npm test
npm run report
```

The `pretest` script runs `bddgen` to generate Playwright specs from the four scenarios tagged `@automated` in `module-2.feature`. The full suite runs those scenarios in each of three browser projects for 12 test cases. To select one browser:

```sh
npm test -- --project=chrome
npm test -- --project=firefox
npm test -- --project=webkit
```

The tests require access to the public Toolshop demo. Chrome uses the Google Chrome channel, Firefox uses Playwright's bundled browser, and the WebKit project exercises Safari's browser engine.

## API tests and Jenkins

Run the separate read-only API checks with `npm run test:api`. Their HTML report is written to `playwright-report-api/`; the API suite does not require a browser.

For Jenkins on Windows, create two Pipeline jobs using **Pipeline script from SCM**, select Git, enter this repository URL and branch, and use `jenkins/Jenkinsfile.ui` and `jenkins/Jenkinsfile.api` as the respective script paths. Each job checks out the repository and runs on a hashed two-hour schedule. The UI job installs the required browsers. Node.js and Git must be available to the Jenkins service account. Run each job manually once to check the console output and archived reports before your mentor demo. Jenkins and the necessary plugins must be installed separately.

## Project files

| File                            | Purpose                                                                                                                                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`                  | Declares the pinned Playwright Test dependency and the browser installation, test, and report scripts.                                                                                                                  |
| `package-lock.json`             | Records the dependency graph resolved by npm.                                                                                                                                                                           |
| `playwright.config.js`          | Sets the Toolshop base URL, browser projects, headless mode, two parallel workers, and one retry after the first attempt. The list reporter prints terminal results, and the HTML reporter provides a browsable report. |
| `steps/toolshop.steps.js`       | Binds Gherkin sentences to JavaScript actions and assertions.                                                                                                                                                           |
| `fixtures/toolshop.fixtures.js` | Supplies page objects and registers a fresh demo customer for scenarios that require one.                                                                                                                               |
| `pages/`                        | Contains the Toolshop page objects and their UI locators and actions.                                                                                                                                                   |
| `data/customer.data.js`         | Builds customer registration payloads with a unique email and supplies the incorrect password for the sign-in scenario.                                                                                                 |
| `module-2.feature`              | Contains all eight Module 2 scenarios. The four tagged `@automated` drive the executable tests.                                                                                                                         |
| `.gitignore`                    | Excludes dependencies, generated specs, test artifacts, and HTML reports from Git.                                                                                                                                      |

Start with [the Module 2 feature](module-2.feature) and follow its sentences into [the step definitions](steps/toolshop.steps.js). For the assignment's Answer field, push the solution branch and use its pull-request URL.
