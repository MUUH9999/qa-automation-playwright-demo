import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly openLoginTrigger: Locator;
  readonly phoneOrUsernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openLoginTrigger = page.getByRole('button', { name: /deposit|login|sign in/i }).first();
    this.phoneOrUsernameInput = page
      .getByLabel(/phone|username/i)
      .or(page.locator('input[type="tel"], input[name="phone"], input[name="username"], input[placeholder*="09"], input[placeholder*="phone" i]').first());
    this.passwordInput = page
      .getByLabel(/password/i)
      .or(page.locator('input[type="password"]').first());
    this.submitButton = page
      .getByRole('button', { name: /log in|sign in|login|continue/i })
      .first();
    this.errorAlert = page
      .getByRole('alert')
      .or(page.locator('[data-testid="auth-error"], .error-message, .text-red-500, .text-destructive').first());
  }

  async openAuthModal() {
    await this.page.goto('/dashboard');
    if (!(await this.phoneOrUsernameInput.isVisible())) {
      await this.openLoginTrigger.click();
    }
  }

  async login(identifier: string, password: string) {
    await this.phoneOrUsernameInput.fill(identifier);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectLoginError() {
    await expect(this.errorAlert).toBeVisible({ timeout: 10_000 });
  }
}
