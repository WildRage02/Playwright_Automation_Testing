
import { test, expect } from '../fixtures/testSetup.js';

// Test data
import loginData from '../testdata/loginData.json' with { type: 'json' };
import searchData from '../testdata/searchData.json' with { type: 'json' };
import bookingData from '../testdata/bookingData.json' with { type: 'json' };

// Page Object Model classes
import LoginPage from '../pages/loginPage.js';
import SearchHotelPage from '../pages/searchHotelPage.js';
import SelectHotelPage from '../pages/SelectHotelPage.js';
import BookingPage from '../pages/bookingPage.js';
import ItineraryPage from '../pages/ItineraryPage.js';

// Screenshot utility
import { attachStepScreenshot } from '../utilities/screenshot.js';

// Test data
const user = loginData.validUsers[0];
const search = searchData.validSearch;
const booking = bookingData.validBooking;


test('E2E-01: Complete hotel booking from login to logout', async ({ page }) => {

    // Adactin may take additional time to process a booking.
    test.setTimeout(180000);


    // -------------------------------------------------
    // STEP 1: LOGIN
    // -------------------------------------------------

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
            'Successfully Logged In'
        );

    });


    // -------------------------------------------------
    // STEP 2: SEARCH HOTEL
    // -------------------------------------------------

    const searchPage = new SearchHotelPage(page);

    await test.step('02 - Search Hotel', async () => {

        await searchPage.searchHotel(search);

        await attachStepScreenshot(
            page,
            'Hotel Search Results Displayed'
        );

    });


    // -------------------------------------------------
    // STEP 3: SELECT HOTEL
    // -------------------------------------------------

    const selectPage = new SelectHotelPage(page);

    await test.step('03 - Select Hotel', async () => {

        await selectPage.selectHotelAndContinue();

        await attachStepScreenshot(
            page,
            'Hotel Selected and Booking Form Displayed'
        );

    });


    // -------------------------------------------------
    // STEP 4: FILL BOOKING DETAILS
    // -------------------------------------------------

    const bookingPage = new BookingPage(page);

    await test.step('04 - Fill Booking Details', async () => {

        await expect(bookingPage.firstName)
            .toBeVisible({ timeout: 20000 });

        await bookingPage.fillBookingDetails(booking);

        await attachStepScreenshot(
            page,
            'Booking Details Entered'
        );

    });


    // -------------------------------------------------
    // STEP 5: CONFIRM HOTEL BOOKING
    // -------------------------------------------------

    await test.step('05 - Confirm Hotel Booking', async () => {

        await bookingPage.bookNow();

        await attachStepScreenshot(
            page,
            'Hotel Booking Submitted'
        );

    });


    // -------------------------------------------------
    // STEP 6: VERIFY BOOKING CONFIRMATION
    // -------------------------------------------------

    const itineraryPage = new ItineraryPage(page);

    await test.step('06 - Verify Booking Confirmation', async () => {

        const orderNumber = await itineraryPage.getOrderNumber();

        expect(orderNumber).not.toBe('');

        await attachStepScreenshot(
            page,
            'Booking Confirmation and Order Number Verified'
        );

    });


    // -------------------------------------------------
    // STEP 7: LOGOUT
    // -------------------------------------------------

    await test.step('07 - Logout After Successful Booking', async () => {

        await itineraryPage.logout();

        await expect(page.locator('.reg_success'))
            .toContainText('You have successfully logged out.');

        await attachStepScreenshot(
            page,
            'Successfully Logged Out'
        );

    });

});