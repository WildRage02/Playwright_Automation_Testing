
import { test } from '@playwright/test';

/**
 * Attach screenshot during test execution.
 */
export async function attachStepScreenshot(page, name) {

    await test.info().attach(name, {

        body: await page.screenshot(),

        contentType: 'image/png'

    });

}

/**
 * Attach screenshot after test execution.
 */
export async function attachScreenshotAfterEach(page, testInfo) {

    const screenshotName =
        testInfo.status !== testInfo.expectedStatus
            ? 'Failure Screenshot'
            : 'Final Screenshot';

    await testInfo.attach(screenshotName, {

        body: await page.screenshot(),

        contentType: 'image/png'

    });

}