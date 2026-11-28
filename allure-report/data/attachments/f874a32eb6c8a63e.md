# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: negative-tests.spec.js >> N-05: Logout attempt without logging in
- Location: tests\negative-tests.spec.js:200:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#username')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#username') with timeout 5000ms
  - waiting for locator('#username')

```

```yaml
- table:
  - rowgroup:
    - 'row "Adactin Group Adactin Group: Hotel Reservation System"':
      - cell "Adactin Group":
        - img "Adactin Group"
      - 'cell "Adactin Group: Hotel Reservation System"':
        - 'img "Adactin Group: Hotel Reservation System"'
    - row:
      - cell
- table:
  - rowgroup:
    - row "You have successfully logged out. Click here to login again Adactin Hotel Mobile App DOWNLOAD the Hotel Mobile App and extend your experience. Click to know more about how to get the app on Android or IOS. HotelApp Web Services Access Hotel App SOAP and Rest Services to learn web services testing. Click to know more. Sample TestCases DOWNLOAD a complete set of readymade sample TEST CASES for this application. Enjoy automation! Known Defects DOWNLOAD list of known defects for this application. Book on Automation About Adactin Get solutions for all your testing needs. Visit www.adactin.com today!":
      - cell "You have successfully logged out. Click here to login again":
        - table:
          - rowgroup:
            - row "You have successfully logged out. Click here to login again":
              - cell "You have successfully logged out. Click here to login again":
                - text: You have successfully logged out.
                - link "Click here to login again":
                  - /url: index.php
      - cell "Adactin Hotel Mobile App DOWNLOAD the Hotel Mobile App and extend your experience. Click to know more about how to get the app on Android or IOS. HotelApp Web Services Access Hotel App SOAP and Rest Services to learn web services testing. Click to know more. Sample TestCases DOWNLOAD a complete set of readymade sample TEST CASES for this application. Enjoy automation! Known Defects DOWNLOAD list of known defects for this application. Book on Automation About Adactin Get solutions for all your testing needs. Visit www.adactin.com today!":
        - table:
          - rowgroup:
            - row "Adactin Hotel Mobile App DOWNLOAD the Hotel Mobile App and extend your experience. Click to know more about how to get the app on Android or IOS.":
              - cell "Adactin Hotel Mobile App DOWNLOAD the Hotel Mobile App and extend your experience. Click to know more about how to get the app on Android or IOS.":
                - heading "Adactin Hotel Mobile App" [level=4]
                - link "DOWNLOAD":
                  - /url: https://adactinhotelapp.com/resources/AdactinHotelApp_SetupGuide.pdf
                - text: the Hotel Mobile App and extend your experience. Click to know more about how to get the app on Android or IOS.
            - row "HotelApp Web Services Access Hotel App SOAP and Rest Services to learn web services testing. Click to know more.":
              - cell "HotelApp Web Services Access Hotel App SOAP and Rest Services to learn web services testing. Click to know more.":
                - heading "HotelApp Web Services" [level=4]
                - text: Access Hotel App SOAP and Rest Services to learn web services testing.
                - link "Click":
                  - /url: https://adactinhotelapp.com/HotelAdactinWebServices/
                - text: to know more.
            - row "Sample TestCases DOWNLOAD a complete set of readymade sample TEST CASES for this application. Enjoy automation!":
              - cell "Sample TestCases DOWNLOAD a complete set of readymade sample TEST CASES for this application. Enjoy automation!":
                - heading "Sample TestCases" [level=4]
                - link "DOWNLOAD":
                  - /url: http://adactinhotelapp.com/resources/Sample-TestCases_HotelApplication.pdf
                - text: a complete set of readymade sample TEST CASES for this application. Enjoy automation!
            - row "Known Defects DOWNLOAD list of known defects for this application.":
              - cell "Known Defects DOWNLOAD list of known defects for this application.":
                - heading "Known Defects" [level=4]
                - link "DOWNLOAD":
                  - /url: http://adactinhotelapp.com/resources/KnownDefects_HotelApp.pdf
                - text: list of known defects for this application.
            - row "Book on Automation":
              - cell "Book on Automation":
                - heading "Book on Automation" [level=4]
                - iframe
            - row "About Adactin Get solutions for all your testing needs. Visit www.adactin.com today!":
              - cell "About Adactin Get solutions for all your testing needs. Visit www.adactin.com today!":
                - heading "About Adactin" [level=4]
                - text: Get solutions for all your testing needs. Visit
                - link "www.adactin.com":
                  - /url: http://www.adactin.com
                - text: today!
- table:
  - rowgroup:
    - row:
      - cell
    - row "© 2026 - Adactin.com. All Rights Reserved. Adactin Group Pty. Ltd.":
      - cell "© 2026 - Adactin.com. All Rights Reserved. Adactin Group Pty. Ltd.":
        - text: © 2026 -
        - link "Adactin.com":
          - /url: http://www.adactin.com
        - text: . All Rights Reserved. Adactin Group Pty. Ltd.
```

# Test source

```ts
  133 | 
  134 |         await bookingPage.fillBookingDetails(missingDetails);
  135 | 
  136 |         await bookingPage.bookNowButton.click();
  137 | 
  138 |     });
  139 | 
  140 |     await test.step('Verify personal information validation errors', async () => {
  141 | 
  142 |         await expect(bookingPage.firstNameError)
  143 |             .toBeVisible();
  144 | 
  145 |         await expect(bookingPage.lastNameError)
  146 |             .toBeVisible();
  147 | 
  148 |         await expect(bookingPage.addressError)
  149 |             .toBeVisible();
  150 | 
  151 |     });
  152 | 
  153 |     await test.step('Verify booking was not completed', async () => {
  154 | 
  155 |         await expect(bookingPage.orderNumber)
  156 |             .not.toBeVisible();
  157 | 
  158 |     });
  159 | 
  160 | });
  161 | 
  162 | 
  163 | // =====================================================
  164 | // N-04: Booking with Invalid Credit Card Details
  165 | // =====================================================
  166 | 
  167 | test('N-04: Booking with invalid credit card details', async ({ page }) => {
  168 | 
  169 |     const bookingPage = await navigateToBooking(page);
  170 | 
  171 |     await test.step('Submit booking form with invalid card details', async () => {
  172 | 
  173 |         await bookingPage.fillBookingDetails(invalidCard);
  174 | 
  175 |         await bookingPage.bookNowButton.click();
  176 | 
  177 |     });
  178 | 
  179 |     await test.step('Verify credit card validation error', async () => {
  180 | 
  181 |         await expect(bookingPage.cardNumberError)
  182 |             .toBeVisible();
  183 | 
  184 |     });
  185 | 
  186 |     await test.step('Verify booking was not completed', async () => {
  187 | 
  188 |         await expect(bookingPage.orderNumber)
  189 |             .not.toBeVisible();
  190 | 
  191 |     });
  192 | 
  193 | });
  194 | 
  195 | 
  196 | // =====================================================
  197 | // N-05: Logout Attempt Without Logging In
  198 | // =====================================================
  199 | 
  200 | test('N-05: Logout attempt without logging in', async ({ page }) => {
  201 | 
  202 |     const loginPage = new LoginPage(page);
  203 | 
  204 |     await test.step('Verify unauthenticated login page', async () => {
  205 | 
  206 |         await expect(loginPage.username)
  207 |             .toBeVisible();
  208 | 
  209 |         await expect(loginPage.password)
  210 |             .toBeVisible();
  211 | 
  212 |         await expect(loginPage.logoutButton)
  213 |             .not.toBeVisible();
  214 | 
  215 |     });
  216 | 
  217 |     await test.step('Attempt to access logout endpoint directly', async () => {
  218 | 
  219 |         const response = await page.goto(
  220 |             'https://adactinhotelapp.com/HotelAppBuild2/Logout.php'
  221 |         );
  222 | 
  223 |         // Verify that the endpoint returns a valid HTTP response.
  224 |         expect(response).not.toBeNull();
  225 | 
  226 |         expect(response.status()).toBe(200);
  227 | 
  228 |     });
  229 | 
  230 |     await test.step('Verify unauthenticated user remains on login page', async () => {
  231 | 
  232 |         await expect(page.locator('#username'))
> 233 |             .toBeVisible();
      |              ^ Error: expect(locator).toBeVisible() failed
  234 | 
  235 |         await expect(page.locator('#password'))
  236 |             .toBeVisible();
  237 | 
  238 |         await expect(page.locator('.welcome_menu'))
  239 |             .not.toBeVisible();
  240 | 
  241 |     });
  242 | 
  243 | });
```