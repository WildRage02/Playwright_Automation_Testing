
import { expect } from '@playwright/test';

import BasePage from './BasePage.js';

class ItineraryPage extends BasePage {

    constructor(page) {

        super(page);

        // Booking confirmation
        this.orderNumber = page.locator('#order_no');

        // Navigation
        this.bookedItineraryLink = page.getByRole('link', {
            name: 'Booked Itinerary'
        });

        // Itinerary search
        this.orderNumberSearch = page.locator('#order_id_text');
        this.searchButton = page.locator('#search_hotel_id');
        this.resetButton = page.locator('#reset');

        // Booking results
        this.bookingTable = page.locator('#booking_form');
        this.bookingRows = page.locator('#booking_form tr');
        this.noBookingMessage = page.locator('#search_result_error');

    }

    async getOrderNumber() {

        // Wait until the generated order number is available
        await expect(this.orderNumber)
            .toBeVisible({ timeout: 60000 });

        await expect(this.orderNumber)
            .not.toHaveValue('');

        return await this.orderNumber.inputValue();

    }

    async openBookedItinerary() {

        await expect(this.bookedItineraryLink).toBeVisible();

        await this.bookedItineraryLink.click();

        // Verify that the itinerary search field is displayed
        await expect(this.orderNumberSearch)
            .toBeVisible({ timeout: 15000 });

    }

    async searchBooking(orderNumber) {

        await expect(this.orderNumberSearch).toBeVisible();

        await this.orderNumberSearch.fill(orderNumber);

        await this.searchButton.click();

    }

    async resetSearch() {

        await this.resetButton.click();

    }

}

export default ItineraryPage;