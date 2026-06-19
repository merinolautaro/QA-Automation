import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  // Define Locators
  private readonly successHeader: Locator;
  private readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.successHeader = page.locator('h1.post-title');
    this.logoutButton = page.locator('text=Log out');
  }

  /**
   * Checks if the successful login header is visible.
   */
  async isSuccessHeaderVisible(): Promise<boolean> {
    try {
      await this.successHeader.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Retrieves the successful login header text.
   */
  async getSuccessHeaderText(): Promise<string> {
    await this.waitForElementVisible(this.successHeader);
    return (await this.successHeader.textContent()) || '';
  }

  /**
   * Clicks the Log Out button.
   */
  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  /**
   * Checks if the logout button is visible.
   */
  async isLogoutButtonVisible(): Promise<boolean> {
    try {
      await this.logoutButton.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
