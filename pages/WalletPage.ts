import { Page, Locator, expect } from '@playwright/test';

export class WalletPage {
  readonly page: Page;
  readonly balanceDisplay: Locator;
  readonly depositLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.balanceDisplay = page.getByText(/ETB/i).first();
    this.depositLink = page.getByRole('link', { name: /deposit|add funds/i }).first();
  }

  async goto() {
    await this.page.goto('/wallet', { waitUntil: 'domcontentloaded' });
  }

  async expectWalletLoaded() {
    await expect(this.balanceDisplay).toBeVisible();
  }
}
