# Adactin Hotel Automation Framework

## 1. Project overview

This project is a UI and API test automation framework for the Adactin Hotel Application. It is implemented with JavaScript and Playwright Test.

The framework uses the Page Object Model (POM), JSON-based test data, reusable fixtures and utilities, API response validation, and automated test reporting.

## 2. Technology stack

- **JavaScript / Node.js** — implementation language and runtime.
- **Playwright Test** — browser automation, API requests, assertions, fixtures, and test execution.
- **Page Object Model** — separates page locators/actions from test scenarios.
- **JSON** — stores UI and API test data and API response schemas.
- **Ajv** — validates API response bodies against JSON Schemas.
- **Allure Playwright** — produces Allure test results and attachments.
- **Playwright HTML Reporter** — produces the interactive `playwright-report` report.
- **Docker** — runs the test suite in a consistent container environment.
- **Jenkins** — can run the Docker build and test commands as part of a CI job.

## 3. Framework contents

```text
ArafatKhan_22K-4174_AdactinAutomation/
├── fixtures/
│   └── testSetup.js
├── pages/
│   ├── BasePage.js
│   ├── loginPage.js
│   ├── searchHotelPage.js
│   ├── SelectHotelPage.js
│   ├── bookingPage.js
│   └── ItineraryPage.js
├── testdata/
│   ├── apiData.json
│   ├── apiSchemas.json
│   ├── bookingData.json
│   ├── loginData.json
│   └── searchData.json
├── tests/
│   ├── api.spec.js
│   ├── end-2-end-test.spec.js
│   ├── negative-tests.spec.js
│   └── positive-tests.spec.js
├── utilities/
│   ├── alertHandler.js
│   ├── apiHelper.js
│   ├── screenshot.js
│   └── wait.js
├── docs/
│   └── PROJECT_DOCUMENTATION.md
├── .dockerignore
├── Dockerfile
├── package.json
├── package-lock.json
└── playwright.config.js
```

Generated folders such as `allure-results/`, `allure-report/`, `playwright-report/`, and `test-results/` are created during execution and are not source-code folders.

## 4. Prerequisites

Install the following:

1. Node.js (use a version supported by the installed Playwright release).
2. npm (installed with Node.js).
3. Git, if cloning the repository.
4. Docker Desktop, if running tests in Docker.
5. Jenkins and a Jenkins agent with Docker access, if running through Jenkins.
6. Allure Commandline, if generating and opening Allure HTML reports locally.

## 5. Installation

Open a terminal in the project root (the directory containing `package.json`) and run:

```bash
npm ci
```

Install the browser binaries required by the Playwright projects:

```bash
npx playwright install
```

On a new Linux machine, install the browser operating-system dependencies as well:

```bash
npx playwright install --with-deps
```

The supplied Dockerfile uses the official Playwright image, which already contains browser binaries and their system dependencies. Its image version should match the Playwright version in `package.json` / `package-lock.json`.

## 6. Running tests

Run the complete configured suite:

```bash
npm test
```

Run UI tests only:

```bash
npm run test:ui
```

Run API tests only:

```bash
npm run test:api
```

Run the suite with visible browser windows:

```bash
npx playwright test --headed
```

Run only the Chromium project:

```bash
npx playwright test --project=chromium
```

Run an individual test file:

```bash
npx playwright test tests/positive-tests.spec.js
npx playwright test tests/negative-tests.spec.js
npx playwright test tests/end-2-end-test.spec.js
npx playwright test tests/api.spec.js
```

The Playwright configuration defines Chromium, Firefox, and WebKit projects. Unless a project is selected explicitly, Playwright runs the tests in all configured projects. The configuration uses one worker and disables full parallel execution to reduce conflicts when tests share the Adactin account.

## 7. Test data

Test data is externalized in the `testdata/` directory:

- `loginData.json` — valid and invalid login data.
- `searchData.json` — valid hotel-search data and missing-field data.
- `bookingData.json` — valid booking data and negative booking inputs.
- `apiData.json` — API base URL, endpoint paths, request data, expected status codes, and response-time threshold.
- `apiSchemas.json` — JSON Schemas used to validate API response structures.

Update test data in these JSON files rather than duplicating values throughout test cases. Use test accounts and data authorized for the target test environment.

## 8. Reporting

The Playwright configuration enables three reporters:

- `list` — displays test progress and results in the terminal.
- `allure-playwright` — writes raw Allure results and attachments to `allure-results/`.
- `html` — creates the interactive Playwright report in `playwright-report/` and does not open it automatically.

After a test run, open the Playwright HTML report with:

```bash
npx playwright show-report
```

Generate an Allure HTML report:

```bash
allure generate allure-results --clean -o allure-report
```

Open the generated Allure report:

```bash
allure open allure-report
```

The report directories are generated artifacts. They can be deleted and recreated by running the tests and report-generation commands again.

## 9. Docker execution

Build the image from the project root:

```bash
docker build -t adactin-playwright .
```

Run the test suite:

```bash
docker run --rm adactin-playwright
```

To retain reports and test artifacts on the host, mount output directories into the container.

**Windows Command Prompt:**

```cmd
docker run --rm ^
  -v "%cd%/allure-results:/app/allure-results" ^
  -v "%cd%/playwright-report:/app/playwright-report" ^
  -v "%cd%/test-results:/app/test-results" ^
  adactin-playwright
```

**PowerShell:**

```powershell
docker run --rm `
  -v "${PWD}/allure-results:/app/allure-results" `
  -v "${PWD}/playwright-report:/app/playwright-report" `
  -v "${PWD}/test-results:/app/test-results" `
  adactin-playwright
```

The Dockerfile's default command runs `npx playwright test`. The HTML and Allure reporters write their output to the configured directories. Ensure the mounted host directories exist or are created by Docker.

## 10. Jenkins execution

The project can be run by a Jenkins job on a Windows agent using a Windows batch build step, or by a pipeline on an agent with Docker support.

For a Windows Freestyle job, the basic command sequence is:

```cmd
docker build -t adactin-playwright .
docker run --name adactin-playwright-%BUILD_NUMBER% adactin-playwright
docker cp adactin-playwright-%BUILD_NUMBER%:/app/playwright-report .\playwright-report
docker rm adactin-playwright-%BUILD_NUMBER%
```

Configure Jenkins HTML Publisher to publish the `playwright-report` directory after the build. If the tests fail, make sure the build step still copies the report and removes the container before returning a failing exit code. The Jenkins agent must have Docker CLI available in its PATH, Docker Desktop/Engine must be running, and the job workspace must contain the root-level `Dockerfile`.

For a Jenkins Pipeline job, use a `Jenkinsfile` only if one is present in the repository and the job is configured to load it. The uploaded project archive inspected for this documentation contains a `Dockerfile` but does not contain a `Jenkinsfile`; the Windows batch instructions above describe the Freestyle-job approach.

## 11. Application and API endpoints

The UI tests navigate to the Adactin Hotel Application URL configured in `fixtures/testSetup.js`.

The API tests use the base URL and endpoint paths configured in `testdata/apiData.json`. Keep these values in the test data/configuration file so that the target API can be changed without rewriting the test logic.

## 12. Notes and limitations

- Playwright's browser projects are configured for Chromium, Firefox, and WebKit. A successful run in one browser does not by itself prove that all three browser projects pass.
- The test suite uses a shared Adactin test account in UI scenarios; sequential execution is configured to reduce account/session conflicts.
- API response validation includes status codes, JSON response headers, response-time checks, and Ajv JSON Schema validation.
- Screenshot attachments are created during test steps and after each UI test through the existing screenshot utility and fixture.
- Browser dialogs are supported by `alertHandler.js`; this utility should be used only for scenarios that actually trigger browser dialogs.
- Do not commit credentials, tokens, or private environment files to source control.
