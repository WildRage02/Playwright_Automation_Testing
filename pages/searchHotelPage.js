
import { expect } from '@playwright/test';

import BasePage from './BasePage.js';

class SearchHotelPage extends BasePage {

    constructor(page) {

        super(page);

        // Search locators
        this.location = page.locator('#location');
        this.hotel = page.locator('#hotels');
        this.roomType = page.locator('#room_type');
        this.numberOfRooms = page.locator('#room_nos');

        this.checkInDate = page.locator('#datepick_in');
        this.checkOutDate = page.locator('#datepick_out');

        this.adultsPerRoom = page.locator('#adult_room');
        this.childrenPerRoom = page.locator('#child_room');

        // Buttons
        this.searchButton = page.locator('#Submit');
        this.resetButton = page.locator('#Reset');

        // Validation messages
        this.errorMessage = page.locator('#location_span');

        // Search results
        this.firstHotelRadioButton = page.locator('#radiobutton_0');

    }

    async searchHotel(data) {

        // Select hotel search criteria
        await this.location.selectOption({
            label: data.location
        });

        await this.hotel.selectOption({
            label: data.hotel
        });

        await this.roomType.selectOption({
            label: data.roomType
        });

        await this.numberOfRooms.selectOption(
            data.numberOfRooms
        );

        // Enter check-in and check-out dates
        await this.checkInDate.fill(data.checkInDate);

        await this.checkOutDate.fill(data.checkOutDate);

        // Select guest information
        await this.adultsPerRoom.selectOption(
            data.adultsPerRoom
        );

        await this.childrenPerRoom.selectOption(
            data.childrenPerRoom
        );

        // Submit hotel search
        await this.searchButton.click();

        // Wait for search results
        await expect(this.firstHotelRadioButton)
            .toBeVisible({ timeout: 20000 });

    }

    async searchWithMissingFields() {

        // Submit without entering mandatory information
        await this.searchButton.click();

        // Verify location validation message
        await expect(this.errorMessage)
            .toBeVisible({ timeout: 15000 });

    }

    async resetForm() {

        await this.resetButton.click();

    }

}

export default SearchHotelPage;