
import { test, expect } from '../fixtures/testSetup.js';

// Test data
import loginData from '../testdata/loginData.json' with { type: 'json' };
import searchData from '../testdata/searchData.json' with { type: 'json' };
import bookingData from '../testdata/bookingData.json' with { type: 'json' };

// Page Objects
import LoginPage from '../pages/loginPage.js';
import SearchHotelPage from '../pages/searchHotelPage.js';
import SelectHotelPage from '../pages/SelectHotelPage.js';
import BookingPage from '../pages/bookingPage.js';

// Test data variables
const invalidUser = loginData.invalidUsers[0];
const missingDetails = bookingData.missingPersonalDetails;
const invalidCard = bookingData.invalidCardDetails;


// =====================================================
// Reusable Function: Login with Valid Credentials
// =====================================================

async function performLogin(page) {

    const loginPage = new LoginPage(page);

    const user = loginData.validUsers[0];

    await loginPage.login(
        user.username,
        user.password
    );

    await expect(loginPage.message.first())
        .toContainText(user.expectedMsg);

    return loginPage;

}


// =====================================================
// Reusable Function: Navigate to Booking Form
// =====================================================

async function navigateToBooking(page) {

    await performLogin(page);

    const searchPage = new SearchHotelPage(page);

    await searchPage.searchHotel(searchData.validSearch);

    const selectPage = new SelectHotelPage(page);

    await selectPage.selectHotelAndContinue();

    const bookingPage = new BookingPage(page);

    await expect(bookingPage.firstName)
        .toBeVisible({ timeout: 20000 });

    return bookingPage;

}



test.describe('Negative Test Cases', () => {
// =====================================================
// N-01: Login with Invalid Credentials
// =====================================================

test('N-01: Login with invalid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await test.step('Enter invalid login credentials', async () => {

        await loginPage.username.fill(invalidUser.username);

        await loginPage.password.fill(invalidUser.password);

        await loginPage.loginButton.click();

    });

    await test.step('Verify invalid login error message', async () => {

        await expect(loginPage.errorMessage.first())
            .toContainText(invalidUser.expectedMsg);

    });

});


// =====================================================
// N-02: Search Hotel Without Mandatory Fields
// =====================================================

test('N-02: Search hotel with missing mandatory fields', async ({ page }) => {

    await performLogin(page);

    const searchPage = new SearchHotelPage(page);

    await test.step('Submit search form without mandatory information', async () => {

        await searchPage.searchWithMissingFields();

    });

    await test.step('Verify location validation message', async () => {

        await expect(searchPage.errorMessage)
            .toBeVisible();

    });

});


// =====================================================
// N-03: Booking with Missing Personal Details
// =====================================================

test('N-03: Booking with missing personal details', async ({ page }) => {

    const bookingPage = await navigateToBooking(page);

    await test.step('Submit booking form with missing personal details', async () => {

        await bookingPage.fillBookingDetails(missingDetails);

        await bookingPage.bookNowButton.click();

    });

    await test.step('Verify personal information validation errors', async () => {

        await expect(bookingPage.firstNameError)
            .toBeVisible();

        await expect(bookingPage.lastNameError)
            .toBeVisible();

        await expect(bookingPage.addressError)
            .toBeVisible();

    });

    await test.step('Verify booking was not completed', async () => {

        await expect(bookingPage.orderNumber)
            .not.toBeVisible();

    });

});


// =====================================================
// N-04: Booking with Invalid Credit Card Details
// =====================================================

test('N-04: Booking with invalid credit card details', async ({ page }) => {

    const bookingPage = await navigateToBooking(page);

    await test.step('Submit booking form with invalid card details', async () => {

        await bookingPage.fillBookingDetails(invalidCard);

        await bookingPage.bookNowButton.click();

    });

    await test.step('Verify credit card validation error', async () => {

        await expect(bookingPage.cardNumberError)
            .toBeVisible();

    });

    await test.step('Verify booking was not completed', async () => {

        await expect(bookingPage.orderNumber)
            .not.toBeVisible();

    });

});


// =====================================================
// N-05: Logout Attempt Without Logging In
// =====================================================

test('N-05: Logout attempt without logging in', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await test.step('Verify unauthenticated login page', async () => {

        await expect(loginPage.username)
            .toBeVisible();

        await expect(loginPage.password)
            .toBeVisible();

        await expect(loginPage.logoutButton)
            .not.toBeVisible();

    });

    await test.step('Attempt to access logout endpoint directly', async () => {

        const response = await page.goto(
            'https://adactinhotelapp.com/HotelAppBuild2/Logout.php'
        );

        // Verify that the endpoint returns a valid HTTP response.
        expect(response).not.toBeNull();

        expect(response.status()).toBe(200);

    });
    });

});