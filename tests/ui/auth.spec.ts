import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Authentication UI Flow', () => {
  test('renders login form cleanly on desktop and mobile viewports', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openAuthModal();

    await expect(loginPage.phoneOrUsernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeEnabled();
  });

  test('displays validation/auth error on invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openAuthModal();

    await loginPage.login('0900000000', 'InvalidPass123!');
    await loginPage.expectLoginError();
  });
});
