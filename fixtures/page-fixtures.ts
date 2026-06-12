import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

// Declare the types of your custom fixtures
type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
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
});

export { expect } from '@playwright/test';
