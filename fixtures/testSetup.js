
import { test as base, expect } from '@playwright/test';

import BasePage from '../pages/BasePage.js';
import { attachScreenshotAfterEach } from '../utilities/screenshot.js';

// Adactin application URL
const APP_URL = 'https://adactinhotelapp.com/HotelAppBuild2/';

// Custom Playwright fixture
export const test = base.extend({

    pageSetup: [
        async ({ page }, use) => {

            const basePage = new BasePage(page);

            // Navigate to the application before each test
            await basePage.navigate(APP_URL);

            // Execute the actual test
            await use();

        },
        { auto: true }
    ]

});

// Automatically attach a screenshot after every test
test.afterEach(async ({ page }, testInfo) => {

    await attachScreenshotAfterEach(page, testInfo);

});

// Export expect for assertions
export { expect };