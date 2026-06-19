import { Page, Locator } from '@playwright/test';

/**
 * Base Page class that provides common actions and wraps Playwright API.
 * All page objects should extend this class.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Navigates to a specific path using the base URL.
   * @param path Target path (e.g., '/practice-test-login/')
   */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Retrieves the current page title.
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Retrieves the current page URL.
   */
  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Helper to wait for a specific element to be visible.
   * @param locator Playwright Locator
   */
  async waitForElementVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }
}
