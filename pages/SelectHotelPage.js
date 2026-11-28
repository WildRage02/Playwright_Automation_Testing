
import { expect } from '@playwright/test';

import BasePage from './BasePage.js';

class SelectHotelPage extends BasePage {

    constructor(page) {

        super(page);

        // Hotel selection locators
        this.firstHotelRadioButton = page.locator('#radiobutton_0');

        this.hotelName = page.locator('#hotel_name_0');
        this.location = page.locator('#location_0');

        // Navigation buttons
        this.continueButton = page.locator('#continue');
        this.cancelButton = page.locator('#cancel');

        // Booking form locator
        this.bookingFormFirstName = page.locator('#first_name');

    }

    async selectFirstHotel() {

        // Verify that the hotel result is available
        await expect(this.firstHotelRadioButton)
            .toBeVisible({ timeout: 20000 });

        await this.firstHotelRadioButton.check();

    }

    async continueBooking() {

        await expect(this.continueButton).toBeVisible();

        await this.continueButton.click();

        // Verify navigation to the booking form
        await expect(this.bookingFormFirstName)
            .toBeVisible({ timeout: 20000 });

    }

    async selectHotelAndContinue() {

        await this.selectFirstHotel();

        await this.continueBooking();

    }

    async cancelSelection() {

        await this.cancelButton.click();

    }

}

export default SelectHotelPage;