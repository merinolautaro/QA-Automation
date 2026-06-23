import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InfobaePage extends BasePage {
  // Page Element Locators
  public readonly logo: Locator;
  public readonly trendsBar: Locator;
  public readonly mainFeaturedArticle: Locator;
  public readonly mainFeaturedTitle: Locator;
  public readonly sidebarColumns: Locator;
  public readonly dismissNotificationsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('a.mhh-site-logo, a.site-logo').filter({ visible: true }).first();
    this.trendsBar = page.locator('.center-swiper');
    this.mainFeaturedArticle = page.locator('.three-elements-chain-big-card .story-card-ctn');
    this.mainFeaturedTitle = this.mainFeaturedArticle.locator('h2.headline');
    this.sidebarColumns = page.locator('.feed-column-container');
    this.dismissNotificationsButton = page.locator('button, div, span, a').filter({ hasText: /^Después$/ });
  }

  /**
   * Navigates to Infobae homepage with noredirect query parameter.
   */
  async navigateToHome(): Promise<void> {
    await this.page.goto('https://www.infobae.com/?noredirect');
    // Allow page to load
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Attempts to dismiss the push notifications popup if visible.
   */
  async dismissNotificationsIfVisible(): Promise<boolean> {
    try {
      if (await this.dismissNotificationsButton.isVisible({ timeout: 3000 })) {
        await this.dismissNotificationsButton.click();
        return true;
      }
    } catch (e) {
      // Ignored if not visible or not clickable
    }
    return false;
  }

  /**
   * Gets the dimensions (width & height) of the main logo element.
   */
  async getLogoDimensions(): Promise<{ width: number; height: number } | null> {
    const box = await this.logo.boundingBox();
    if (box) {
      return { width: box.width, height: box.height };
    }
    return null;
  }

  /**
   * Retrieves visual CSS property value of the main logo.
   */
  async getLogoCssProperty(propertyName: string): Promise<string> {
    return await this.logo.evaluate(
      (el, prop) => window.getComputedStyle(el).getPropertyValue(prop),
      propertyName
    );
  }

  /**
   * Retrieves the title of the main featured article.
   */
  async getFeaturedArticleTitleText(): Promise<string> {
    return (await this.mainFeaturedTitle.textContent()) || '';
  }

  /**
   * Gets the href attribute of the main featured article.
   */
  async getFeaturedArticleLink(): Promise<string> {
    return (await this.mainFeaturedArticle.getAttribute('href')) || '';
  }

  /**
   * Returns a list of heading texts for all sidebar column sections.
   */
  async getSidebarHeadingTexts(): Promise<string[]> {
    const headings = this.sidebarColumns.locator('.feed-column-heading');
    return await headings.allInnerTexts();
  }
}
