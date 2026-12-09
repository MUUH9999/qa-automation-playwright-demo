# QA Automation Suite — Playwright + TypeScript

[![Playwright CI](https://github.com/MUUH9999/qa-automation-playwright-demo/actions/workflows/playwright.yml/badge.svg)](https://github.com/MUUH9999/qa-automation-playwright-demo/actions/workflows/playwright.yml)

End-to-end UI, cross-viewport (Desktop & Mobile Chrome), and REST API security/financial guardrail automation suite built with **Playwright** and **TypeScript** using the **Page Object Model (POM)**.

## Architecture & Coverage
* **`pages/` (Page Object Model):** Encapsulates resilient role/label locators and guest-to-auth modal flows (`LoginPage.ts`, `WalletPage.ts`).
* **`tests/ui/` (Cross-Viewport E2E):** Validates responsive rendering and invalid-credential error handling across Desktop (`1280x720`) and Mobile Chrome viewports.
* **`tests/api/` (REST API & Financial Guardrails):** Verifies `401`/`403` enforcement on protected cashier endpoints, malformed JWT rejection, and RBAC player-to-admin isolation.
* **`.github/workflows/playwright.yml` (CI/CD):** Automated test execution with HTML report and trace artifact uploads on every push and pull request.

## Quick Start
```bash
npm install
npx playwright install chromium
cp .env.example .env
npx playwright test
npx playwright show-report
```
