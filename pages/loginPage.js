
import { expect } from '@playwright/test';

import BasePage from './BasePage.js';
import { attachStepScreenshot } from '../utilities/screenshot.js';

class LoginPage extends BasePage {

    constructor(page) {

        super(page);

        // Login locators
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login');

        // Login messages
        this.message = page.locator('.welcome_menu');
        this.errorMessage = page.locator('.auth_error');

    }

    async verifyLoginPage() {

        await expect(this.username).toBeVisible();
        await expect(this.password).toBeVisible();
        await expect(this.loginButton).toBeVisible();

        await attachStepScreenshot(
            this.page,
            'Login Page Opened'
        );

    }

    async login(username, password) {

        // Enter username
        await this.username.fill(username);

        await attachStepScreenshot(
            this.page,
            'Username Entered'
        );

        // Enter password
        await this.password.fill(password);

        await attachStepScreenshot(
            this.page,
            'Password Entered'
        );

        // Submit login form
        await this.loginButton.click();

        // Verify successful login
        await expect(this.message.first())
            .toBeVisible({ timeout: 15000 });

        await attachStepScreenshot(
            this.page,
            'Successfully Logged In'
        );

    }

}

export default LoginPage;