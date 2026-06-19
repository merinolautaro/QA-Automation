import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Define Locators
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
    this.errorMessage = page.locator('#error');
  }

  /**
   * Navigates to the login page.
   */
  async navigateToLogin(): Promise<void> {
    await this.navigate('/practice-test-login/');
  }

  /**
   * Enters username and password and clicks Submit.
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  /**
   * Gets the text content of the login page error message if visible.
   */
  async getErrorMessageText(): Promise<string> {
    await this.waitForElementVisible(this.errorMessage);
    return (await this.errorMessage.textContent()) || '';
  }

  /**
   * Checks if the error message is visible on the screen.
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }
}
