
import { expect } from '@playwright/test';

import BasePage from './BasePage.js';

class BookingPage extends BasePage {

    constructor(page) {

        super(page);

        // Personal details
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.billingAddress = page.locator('#address');

        // Payment details
        this.creditCardNumber = page.locator('#cc_num');
        this.creditCardType = page.locator('#cc_type');
        this.expiryMonth = page.locator('#cc_exp_month');
        this.expiryYear = page.locator('#cc_exp_year');
        this.cvv = page.locator('#cc_cvv');

        // Buttons
        this.bookNowButton = page.locator('#book_now');
        this.cancelButton = page.locator('#cancel');

        // Personal details validation messages
        this.firstNameError = page.locator('#first_name_span');
        this.lastNameError = page.locator('#last_name_span');
        this.addressError = page.locator('#address_span');

        // Payment validation messages
        this.cardNumberError = page.locator('#cc_num_span');
        this.cardTypeError = page.locator('#cc_type_span');
        this.expiryMonthError = page.locator('#cc_exp_month_span');
        this.expiryYearError = page.locator('#cc_exp_year_span');
        this.cvvError = page.locator('#cc_cvv_span');

        // Booking confirmation
        this.orderNumber = page.locator('#order_no');

    }

    async fillBookingDetails(data) {

        // Enter personal information
        await this.firstName.fill(data.firstName);

        await this.lastName.fill(data.lastName);

        await this.billingAddress.fill(data.billingAddress);

        // Enter payment information
        await this.creditCardNumber.fill(data.creditCardNumber);

        await this.creditCardType.selectOption({
            label: data.creditCardType
        });

        await this.expiryMonth.selectOption(data.expiryMonth);

        await this.expiryYear.selectOption(data.expiryYear);

        await this.cvv.fill(data.cvv);

    }

    async bookNow() {

        // Verify that the Book Now button is available
        await expect(this.bookNowButton).toBeVisible();

        await this.bookNowButton.click();

        // Wait for the booking confirmation page
        await expect(this.orderNumber)
            .toBeVisible({ timeout: 60000 });

        // Verify that an order number has been generated
        await expect(this.orderNumber)
            .not.toHaveValue('', { timeout: 15000 });

    }

    async completeBooking(data) {

        await this.fillBookingDetails(data);

        await this.bookNow();

    }

    async cancelBooking() {

        await this.cancelButton.click();

    }

}

export default BookingPage;