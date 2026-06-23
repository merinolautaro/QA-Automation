import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { InfobaePage } from '../pages/InfobaePage';

// Declare the types of your custom fixtures
type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  infobaePage: InfobaePage;
};

// Extend the base test with custom page fixtures
export const test = baseTest.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    // Set up the fixture
    const loginPage = new LoginPage(page);
    // Use the fixture value in the test
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    // Set up the fixture
    const dashboardPage = new DashboardPage(page);
    // Use the fixture value in the test
    await use(dashboardPage);
  },

  infobaePage: async ({ page }, use) => {
    // Set up the fixture
    const infobaePage = new InfobaePage(page);
    // Use the fixture value in the test
    await use(infobaePage);
  },
});

export { expect } from '@playwright/test';
