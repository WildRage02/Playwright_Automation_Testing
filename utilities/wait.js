
import { expect } from '@playwright/test';

export class WaitUtils {
  // Wait until an element becomes visible
  static async waitForVisible(locator, timeout = 10000) {
    await expect(locator).toBeVisible({ timeout });
  }

  // Wait until an element becomes hidden
  static async waitForHidden(locator, timeout = 10000) {
    await expect(locator).toBeHidden({ timeout });
  }

  // Wait until an element becomes enabled
  static async waitForEnabled(locator, timeout = 10000) {
    await expect(locator).toBeEnabled({ timeout });
  }

  // Wait until the page reaches a specific URL
  static async waitForURL(page, url, timeout = 10000) {
    await page.waitForURL(url, { timeout });
  }

  // Wait until a specific network response is received
  static async waitForResponse(page, urlPattern, timeout = 15000) {
    return await page.waitForResponse(urlPattern, { timeout });
  }

  // Wait until an element contains the expected text
  static async waitForText(locator, expectedText, timeout = 10000) {
    await expect(locator).toContainText(expectedText, { timeout });
  }
}