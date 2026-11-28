# Project Documentation — Adactin Hotel Automation Framework

## 1. Introduction

The Adactin Hotel Automation Framework is a JavaScript-based automated testing project built with Playwright Test. It covers browser-based workflows in the Adactin Hotel Application and API operations against the API configured in the project's test data.

The framework is organized to separate test scenarios, page-level interactions, reusable setup, test data, and supporting utilities. It uses the Page Object Model (POM), data-driven test inputs, API response validation, and automated reporting.

## 2. Project objectives and scope

The framework is designed to:

- Automate positive and negative hotel-application workflows.
- Validate the end-to-end hotel booking journey.
- Automate API operations using Playwright's API request capabilities.
- Reuse page interactions through page-object classes.
- Keep test inputs and expected API response structures outside test logic.
- Capture screenshots and API response attachments for test investigation.
- Produce Playwright HTML and Allure reports.
- Support repeatable execution locally and in a Docker-based CI environment.

The current source contains four test specifications: positive UI tests, negative UI tests, an end-to-end UI test, and API tests. The exact number of executed cases depends on the test definitions and the browser projects selected at runtime.

## 3. High-level architecture

The architecture is organized into the following layers:

1. **Configuration and runner** — `playwright.config.js` defines test discovery, browser projects, worker settings, retry behavior, and reporters. Playwright Test discovers and executes the tests.
2. **Test layer** — files in `tests/` contain positive, negative, end-to-end, and API scenarios.
3. **Fixture layer** — `fixtures/testSetup.js` extends the Playwright test object, navigates the browser to the application before tests, and attaches a screenshot after each test.
4. **Page Object Model layer** — classes in `pages/` encapsulate page locators and user actions for the application.
5. **API layer** — `tests/api.spec.js` uses `utilities/apiHelper.js` to send API requests, attach responses, measure response times, validate headers, and validate JSON response bodies against schemas.
6. **Test-data layer** — JSON files in `testdata/` provide UI input data, API endpoints and request data, expected status codes, and response schemas.
7. **Utility layer** — `utilities/` contains screenshot, wait, API, and browser-dialog helper functionality.
8. **Application and API under test** — UI tests interact with the configured Adactin application; API tests send requests to the base URL configured in `testdata/apiData.json`.
9. **Reporting layer** — the configured reporters write terminal output, Playwright HTML results, and Allure results/attachments.
10. **Execution environment** — tests can run locally with Node.js or inside the supplied Docker image. Jenkins can orchestrate Docker execution and publish the generated report directory.

## 4. Architecture diagram

The following Mermaid diagram represents the relationships between the components in the uploaded project.

```mermaid
flowchart TD
    CFG["playwright.config.js"] --> RUNNER["Playwright Test Runner"]

    RUNNER --> UI_POS["positive-tests.spec.js"]
    RUNNER --> UI_NEG["negative-tests.spec.js"]
    RUNNER --> UI_E2E["end-2-end-test.spec.js"]
    RUNNER --> API_TEST["api.spec.js"]

    RUNNER --> FIX["fixtures/testSetup.js"]
    FIX --> BASE["BasePage.js"]
    FIX --> SHOT["screenshot.js"]

    UI_POS --> POM["Page Object Model"]
    UI_NEG --> POM
    UI_E2E --> POM

    POM --> BASE
    POM --> LOGIN["loginPage.js"]
    POM --> SEARCH["searchHotelPage.js"]
    POM --> SELECT["SelectHotelPage.js"]
    POM --> BOOK["bookingPage.js"]
    POM --> ITIN["ItineraryPage.js"]

    UI_POS --> UDATA["UI JSON test data"]
    UI_NEG --> UDATA
    UI_E2E --> UDATA

    API_TEST --> API_HELPER["apiHelper.js"]
    API_TEST --> API_DATA["apiData.json"]
    API_TEST --> API_SCHEMA["apiSchemas.json"]
    API_HELPER --> AJV["Ajv schema validation"]

    POM --> APP["Adactin Hotel Application"]
    API_HELPER --> API["Configured REST API"]

    POM --> WAIT["wait.js"]
    POM --> ALERT["alertHandler.js"]

    RUNNER --> LIST["Terminal list reporter"]
    RUNNER --> HTML["playwright-report/"]
    RUNNER --> ALLURE["allure-results/"]
    ALLURE --> ALLURE_HTML["Allure HTML report"]

    DOCKER["Dockerfile"] --> CONTAINER["Playwright container"]
    CONTAINER --> RUNNER
    JENKINS["Jenkins job / build step"] --> DOCKER
    JENKINS --> PUBLISH["HTML report publishing"]
    HTML --> PUBLISH
```

## 5. Component details

### 5.1 Configuration

`playwright.config.js` configures:

- Test directory: `./tests`.
- Sequential execution using `fullyParallel: false` and `workers: 1`.
- CI-only retry behavior through the `CI` environment variable.
- `forbidOnly` in CI to prevent accidental focused test runs.
- Three browser projects: Chromium, Firefox, and WebKit.
- Trace collection on the first retry.
- Three reporters: terminal list, Allure Playwright, and Playwright HTML.

The HTML reporter writes to `playwright-report/` and is configured not to open the report automatically.

### 5.2 Test suites

| Test file | Responsibility |
|---|---|
| `positive-tests.spec.js` | Positive UI scenarios such as valid login, hotel search, selection, booking confirmation, and logout. |
| `negative-tests.spec.js` | Negative UI scenarios such as invalid login, missing required search/booking data, invalid card data, and unauthenticated logout access. |
| `end-2-end-test.spec.js` | Exercises the complete booking journey from login through hotel search, selection, booking confirmation, and logout. |
| `api.spec.js` | Tests the configured user-management API operations: GET, POST registration, POST login, PUT account replacement, and DELETE account. |

### 5.3 Fixtures and hooks

`fixtures/testSetup.js` creates a custom Playwright test fixture. Its automatic `pageSetup` fixture navigates to the Adactin application before each test. An `afterEach` hook calls the screenshot utility to attach a final or failure screenshot based on the test result.

Playwright manages browser and context lifecycle through its test runner and built-in fixtures.

### 5.4 Page Object Model

The `pages/` directory separates page-specific locators and actions from test scenarios:

- `BasePage.js` — shared base-page functionality, including navigation.
- `loginPage.js` — login-page interactions and related elements.
- `searchHotelPage.js` — hotel-search form interactions.
- `SelectHotelPage.js` — hotel selection and continuation.
- `bookingPage.js` — booking form interactions and submission.
- `ItineraryPage.js` — booking confirmation/order details and logout.

This separation allows test cases to describe workflows while page objects encapsulate the details of interacting with the application.

### 5.5 Test data

The `testdata/` directory stores external JSON data:

| File | Contents |
|---|---|
| `loginData.json` | Valid and invalid login credentials and expected messages. |
| `searchData.json` | Valid hotel search values and missing mandatory search values. |
| `bookingData.json` | Valid booking details and negative booking inputs. |
| `apiData.json` | API base URL, endpoint paths, request data, expected HTTP statuses, and response-time limit. |
| `apiSchemas.json` | JSON Schema definitions for the API responses. |

### 5.6 Utilities

| Utility | Responsibility |
|---|---|
| `screenshot.js` | Captures screenshots during test steps and attaches a screenshot after each UI test. |
| `wait.js` | Provides reusable waits for visibility, hidden state, enabled state, URL, response, and text. |
| `alertHandler.js` | Provides handlers for accepting, dismissing, and reading browser dialogs. |
| `apiHelper.js` | Sends supported HTTP methods, records response time, attaches response bodies, creates unique users, extracts tokens, validates response headers, and validates JSON schemas with Ajv. |

### 5.7 API test design

The API test suite uses the base URL and endpoint paths from `testdata/apiData.json`. It covers:

- **GET** — retrieve all users.
- **POST** — register a user.
- **POST** — authenticate a registered user.
- **PUT** — replace/update an existing user account.
- **DELETE** — delete an authenticated user account.

The helper measures response time and exposes common checks for JSON content type and response-time thresholds. The test suite validates response structures using the JSON Schemas in `apiSchemas.json` through Ajv. API response bodies are attached to the test report for inspection.

### 5.8 Reporting and evidence

The project enables:

- **List reporter** — live test execution output in the terminal.
- **Playwright HTML reporter** — interactive report in `playwright-report/`.
- **Allure Playwright reporter** — raw results and attachments in `allure-results/`.

The existing screenshot utility attaches screenshots at test steps and after tests. The API helper attaches response bodies. These artifacts support debugging and review of test execution.

## 6. Execution workflow

### Local execution

1. Install Node.js and npm.
2. Open the project root in a terminal.
3. Run `npm ci` to install locked dependencies.
4. Run `npx playwright install` to install browser binaries.
5. Execute the complete suite with `npm test`, or select UI/API tests using the npm scripts.
6. Open the Playwright report with `npx playwright show-report`.
7. Generate and open the Allure report if Allure Commandline is installed.

### Docker execution

1. Ensure Docker Desktop or Docker Engine is running.
2. Build the image from the directory containing the Dockerfile.
3. Run the container.
4. Mount report directories when the host needs to retain generated output after the container exits.
5. Publish or inspect `playwright-report/` and `allure-results/`.

### Jenkins execution

A Jenkins job can check out the repository, build the Docker image, run the container, copy `playwright-report/` from the container to the workspace, and publish it using the Jenkins HTML Publisher plugin. The Jenkins agent must have Docker available and the workspace must contain the root-level `Dockerfile`.

The uploaded source archive contains a Dockerfile and `.dockerignore`, but no Jenkinsfile. Therefore, this documentation describes Jenkins as a job/build-step integration rather than claiming that a declarative Jenkins pipeline file is included.

## 7. Design considerations

- **Maintainability:** page interactions are kept in page-object classes rather than repeated in test files.
- **Reusability:** common setup and helper behavior is centralized in fixtures and utilities.
- **Data separation:** test inputs and API schemas are external JSON files.
- **Execution stability:** sequential execution is configured because UI scenarios use a shared test account.
- **Observability:** screenshots, API response attachments, terminal output, and HTML reports provide execution evidence.
- **Portability:** Docker provides a repeatable runtime with the Playwright browser dependencies included in the base image.

## 8. Current project boundaries

- The UI application URL is defined in `fixtures/testSetup.js`.
- The REST API base URL and endpoint paths are defined in `testdata/apiData.json`.
- Browser coverage is configured for Chromium, Firefox, and WebKit; results should be assessed per browser project.
- The project archive supplied for documentation contains `Dockerfile`, `.dockerignore`, and the Playwright configuration. It does not contain a `Jenkinsfile` or a separate logger utility.
- Report folders are generated output and should not be treated as source files.

## 9. Conclusion

The framework combines UI automation, end-to-end workflow testing, API automation, reusable page objects, external test data, API schema validation, and automated reporting. Its modular organization supports test maintenance and provides a foundation for execution through Docker and Jenkins.
