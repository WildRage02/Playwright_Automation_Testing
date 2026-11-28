
import { expect } from '@playwright/test';

import { attachStepScreenshot } from '../utilities/screenshot.js';

class BasePage {

    constructor(page) {

        this.page = page;

        // Common navigation locators
        this.logoutButton = page.getByRole('link', {
            name: 'Logout'
        });

        this.logoutMessage = page.locator('.reg_success');

    }

    async navigate(url) {

        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        });

    }

    async logout() {

        // Verify that the Logout link is available
        await expect(this.logoutButton).toBeVisible();

        await this.logoutButton.click();

        // Verify successful logout
        await expect(this.logoutMessage)
            .toContainText('You have successfully logged out.', {
                timeout: 15000
            });

        await attachStepScreenshot(
            this.page,
            'Successfully Logged Out'
        );

    }

}

export default BasePage;