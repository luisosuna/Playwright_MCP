# Sauce Demo E2E Tests

This project contains end-to-end tests for the [Sauce Demo](https://www.saucedemo.com/) website, implemented using [Playwright](https://playwright.dev/).

## Test Scenario: Checkout Flow

The current test suite covers the following scenario:

1.  **Login:** Logs in to the Sauce Demo website using the standard user credentials.
2.  **Inventory Verification:** Verifies that the user is redirected to the inventory page.
3.  **Add to Cart:** Adds two specific items (Sauce Labs Backpack and Sauce Labs Bike Light) to the shopping cart.
4.  **Cart Badge Verification:** Confirms that the cart badge correctly displays '2' items.
5.  **Navigate to Cart:** Goes to the shopping cart page.
6.  **Cart Contents Verification:** Ensures both selected items are visible in the cart.
7.  **Proceed to Checkout:** Navigates to the checkout information page.
8.  **Fill Checkout Information:** Fills in the first name, last name, and postal code.
9.  **Checkout Overview:** Verifies that the user is on the checkout overview page and that the "Finish" button is visible and enabled.

## Project Setup

To get started with this project, follow these steps:

1.  **Prerequisites:**
    *   Ensure you have [Node.js](https://nodejs.org/) installed (which includes npm).
    *   Alternatively, you can use [Yarn](https://yarnpkg.com/) if you prefer.

2.  **Clone the repository (if you haven't already):**
    ```bash
    git clone <repository_url>
    cd <repository_directory>
    ```

3.  **Install Dependencies:**
    Open your terminal in the project root directory and run:
    ```bash
    npm install
    ```
    or if you are using Yarn:
    ```bash
    yarn install
    ```
    This command will download and install Playwright and other necessary project dependencies listed in `package.json`.

## Running the Tests

To execute the Playwright tests, run the following command in your terminal from the project root:

```bash
npx playwright test
```

This command will run all tests defined in the `tests` directory.

### Viewing Test Reports

After the tests have finished, an HTML report will be generated. You can view it by running:

```bash
npx playwright show-report
```
This will open the report in your web browser, allowing you to see detailed results for each test, including steps, assertions, and any errors.

## Browser Configuration

As defined in `playwright.config.ts`, tests are configured to run against the following browsers:

*   Chromium
*   Firefox
*   WebKit (Safari)

This ensures cross-browser compatibility for the tested features.

## Project Screenshots

This project includes the following screenshots:

*   `scenario1-valid-login.png`: Likely depicts a successful login attempt.
*   `scenario2-locked-out-user.png`: Likely illustrates an attempt to log in with a locked-out user account.

These images can be useful for understanding different test states or results.
