import { test, expect } from '../fixtures/page-fixtures';

test.describe('Login Functionality - Practice Test Automation', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page before each test
    await loginPage.navigateToLogin();
  });

  test('should login successfully with valid credentials', async ({ loginPage, dashboardPage }) => {
    // Perform login action
    await loginPage.login('student', 'Password123');

    // Assert that landing page is correct
    await expect(dashboardPage.getPageUrl()).resolves.toContain('/logged-in-successfully/');
    await expect(dashboardPage.isSuccessHeaderVisible()).resolves.toBe(true);
    await expect(dashboardPage.getSuccessHeaderText()).resolves.toContain('Logged In Successfully');
    await expect(dashboardPage.isLogoutButtonVisible()).resolves.toBe(true);
  });

  test('should fail to login with invalid username', async ({ loginPage }) => {
    // Perform login with invalid username
    await loginPage.login('invalidUser', 'Password123');

    // Assert error message
    await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
    await expect(loginPage.getErrorMessageText()).resolves.toContain('Your username is invalid!');
  });

  test('should fail to login with invalid password', async ({ loginPage }) => {
    // Perform login with invalid password
    await loginPage.login('student', 'wrongPassword');

    // Assert error message
    await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
    await expect(loginPage.getErrorMessageText()).resolves.toContain('Your password is invalid!');
  });

});
