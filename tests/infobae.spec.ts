import { test, expect } from '../fixtures/page-fixtures';
import * as path from 'path';
import * as fs from 'fs';

test.describe('Infobae Homepage Visual and Content Testing', () => {
  
  test.beforeEach(async ({ infobaePage }) => {
    // Navigate to homepage
    await infobaePage.navigateToHome();
    // Dismiss notifications popup if visible
    await infobaePage.dismissNotificationsIfVisible();
  });

  test('should verify main logo visual aspects', async ({ infobaePage }) => {
    const logo = infobaePage.logo;
    
    // Assert visibility
    await expect(logo).toBeVisible();
    
    // Verify logo dimensions are within expected range
    const dimensions = await infobaePage.getLogoDimensions();
    expect(dimensions).not.toBeNull();
    if (dimensions) {
      console.log(`Logo dimensions: Width = ${dimensions.width}px, Height = ${dimensions.height}px`);
      expect(dimensions.width).toBeGreaterThan(100);
      expect(dimensions.height).toBeGreaterThan(20);
    }
    
    // Verify CSS visual properties (color, display, etc.)
    const displayStyle = await infobaePage.getLogoCssProperty('display');
    console.log(`Logo display style: ${displayStyle}`);
    expect(displayStyle).not.toBe('none');

    // Take screenshot of the logo for the report
    const screenshotDir = path.join(__dirname, '../reports/screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    const screenshotPath = path.join(screenshotDir, 'infobae-logo.png');
    await logo.screenshot({ path: screenshotPath });
    console.log(`Logo screenshot saved to: ${screenshotPath}`);
  });

  test('should verify trends bar visual presence', async ({ infobaePage }) => {
    const trendsBar = infobaePage.trendsBar;
    
    // Assert visibility
    await expect(trendsBar).toBeVisible();
    
    // Verify it contains multiple trends links
    const linksCount = await trendsBar.locator('a').count();
    console.log(`Number of trend links: ${linksCount}`);
    expect(linksCount).toBeGreaterThan(0);

    // Take screenshot of the trends bar
    const screenshotDir = path.join(__dirname, '../reports/screenshots');
    const screenshotPath = path.join(screenshotDir, 'trends-bar.png');
    await trendsBar.screenshot({ path: screenshotPath });
  });

  test('should verify main featured article visual and content structure', async ({ infobaePage }) => {
    const featuredCard = infobaePage.mainFeaturedArticle;
    
    // Assert visibility
    await expect(featuredCard).toBeVisible();
    
    // Verify title is not empty
    const titleText = await infobaePage.getFeaturedArticleTitleText();
    console.log(`Featured Article Title: "${titleText}"`);
    expect(titleText.length).toBeGreaterThan(10);
    
    // Verify link is present
    const link = await infobaePage.getFeaturedArticleLink();
    console.log(`Featured Article Link: "${link}"`);
    expect(link).toContain('/');
    
    // Verify CSS properties of the title (e.g. font-weight, color)
    const fontWeight = await infobaePage.mainFeaturedTitle.evaluate(el => window.getComputedStyle(el).fontWeight);
    console.log(`Title font-weight: ${fontWeight}`);
    expect(parseInt(fontWeight) || fontWeight).toBeTruthy();

    // Take screenshot of the featured article card
    const screenshotDir = path.join(__dirname, '../reports/screenshots');
    const screenshotPath = path.join(screenshotDir, 'featured-article.png');
    await featuredCard.screenshot({ path: screenshotPath });
  });

  test('should check sidebar columns content and visibility', async ({ infobaePage }) => {
    const sidebar = infobaePage.sidebarColumns;
    
    // Verify we have sidebar columns visible
    const count = await sidebar.count();
    console.log(`Number of sidebar columns found: ${count}`);
    expect(count).toBeGreaterThan(0);
    
    // Get headings to verify sections
    const headings = await infobaePage.getSidebarHeadingTexts();
    console.log('Sidebar section headings:', headings);
    expect(headings).toContain('ÚLTIMAS NOTICIAS');
    
    // Take screenshot of the first sidebar column
    if (count > 0) {
      const screenshotDir = path.join(__dirname, '../reports/screenshots');
      const screenshotPath = path.join(screenshotDir, 'sidebar-column.png');
      await sidebar.first().screenshot({ path: screenshotPath });
    }
  });

});
