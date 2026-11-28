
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
import ItineraryPage from '../pages/ItineraryPage.js';

// Screenshot utility
import { attachStepScreenshot } from '../utilities/screenshot.js';

// Test data variables
const user = loginData.validUsers[0];
const search = searchData.validSearch;
const booking = bookingData.validBooking;


// =====================================================
// Reusable Function: Login
// =====================================================

async function performLogin(page) {

    const loginPage = new LoginPage(page);

    await test.step('01 - Login to Application', async () => {

        await loginPage.verifyLoginPage();

        await loginPage.login(
            user.username,
            user.password
        );

        await expect(loginPage.message.first())
            .toContainText(user.expectedMsg);

        await attachStepScreenshot(
            page,
            'Welcome Message Displayed'
        );

    });

    return loginPage;

}


// =====================================================
// Reusable Function: Search Hotel
// =====================================================

async function performHotelSearch(page) {

    const searchPage = new SearchHotelPage(page);

    await test.step('02 - Search Hotel', async () => {

        await searchPage.searchHotel(search);

        await attachStepScreenshot(
            page,
            'Hotel Search Results Displayed'
        );

    });

    return new SelectHotelPage(page);

}


// =====================================================
// Reusable Function: Select Hotel
// =====================================================

async function proceedToBooking(page, selectPage) {

    const bookingPage = new BookingPage(page);

    await test.step('03 - Select Hotel and Continue', async () => {

        await selectPage.selectHotelAndContinue();

        await expect(bookingPage.firstName)
            .toBeVisible({ timeout: 20000 });

        await attachStepScreenshot(
            page,
            'Booking Form Displayed'
        );

    });

    return bookingPage;

}


// =====================================================
// Reusable Function: Complete Hotel Booking
// =====================================================

async function completeHotelBooking(page) {

    await performLogin(page);

    const selectPage = await performHotelSearch(page);

    const bookingPage = await proceedToBooking(
        page,
        selectPage
    );

    await test.step('04 - Fill Booking Details', async () => {

        await bookingPage.fillBookingDetails(booking);

        await attachStepScreenshot(
            page,
            'Booking Details Entered'
        );

    });

    await test.step('05 - Confirm Hotel Booking', async () => {

        await bookingPage.bookNow();

        await attachStepScreenshot(
            page,
            'Booking Submitted'
        );

    });

    const itineraryPage = new ItineraryPage(page);

    await test.step('06 - Verify Booking Confirmation', async () => {

        const orderNumber = await itineraryPage.getOrderNumber();

        expect(orderNumber).not.toBe('');

        await attachStepScreenshot(
            page,
            'Booking Confirmation Displayed'
        );

    });

    return itineraryPage;

}


// =====================================================
// Reusable Function: Logout
// =====================================================

async function performLogout(pageObject) {

    await test.step('Logout from Application', async () => {

        await pageObject.logout();

    });

}


// =====================================================
// POSITIVE TEST CASES
// =====================================================

test.describe('Positive Test Cases', () => {

    // Allow additional time for Adactin booking processing.
    test.describe.configure({ timeout: 150000 });


    // -------------------------------------------------
    // P-01: Login with Valid Credentials
    // -------------------------------------------------

    test('P-01: Login with valid credentials', async ({ page }) => {

        const loginPage = await performLogin(page);

        await performLogout(loginPage);

    });


    // -------------------------------------------------
    // P-02: Search Hotel with Valid Details
    // -------------------------------------------------

    test('P-02: Search hotel with valid details', async ({ page }) => {

        await performLogin(page);

        const selectPage = await performHotelSearch(page);

        await expect(selectPage.firstHotelRadioButton)
            .toBeVisible();

        await performLogout(selectPage);

    });


    // -------------------------------------------------
    // P-03: Select Hotel and Navigate to Booking Form
    // -------------------------------------------------

    test(
        'P-03: Successful hotel selection and navigation to booking form',
        async ({ page }) => {

            await performLogin(page);

            const selectPage = await performHotelSearch(page);

            const bookingPage = await proceedToBooking(
                page,
                selectPage
            );

            await expect(bookingPage.firstName)
                .toBeVisible();

            await performLogout(bookingPage);

        }
    );


    // -------------------------------------------------
    // P-04: Verify Booking Confirmation
    // -------------------------------------------------

    test('P-04: Verify booking confirmation', async ({ page }) => {

        const itineraryPage = await completeHotelBooking(page);

        await test.step('07 - Verify Generated Order Number', async () => {

            const orderNumber = await itineraryPage.getOrderNumber();

            expect(orderNumber).not.toBe('');

            await attachStepScreenshot(
                page,
                'Order Number Verified'
            );

        });

        await performLogout(itineraryPage);

    });


    // -------------------------------------------------
    // P-05: Logout After Booking
    // -------------------------------------------------

    test('P-05: Logout after booking', async ({ page }) => {

        const itineraryPage = await completeHotelBooking(page);

        await test.step('07 - Verify Booking Before Logout', async () => {

            const orderNumber = await itineraryPage.getOrderNumber();

            expect(orderNumber).not.toBe('');

            await attachStepScreenshot(
                page,
                'Booking Details Verified Before Logout'
            );

        });

        await test.step('08 - Logout After Booking', async () => {

            await itineraryPage.logout();

            await expect(page.locator('.reg_success'))
                .toContainText('You have successfully logged out.');

        });

    });

});