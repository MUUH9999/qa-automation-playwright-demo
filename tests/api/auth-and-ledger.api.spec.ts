import { test, expect } from '@playwright/test';

const API_BASE = process.env.API_URL || 'https://admas.app';

test.describe('REST API Auth & Financial Endpoint Guardrails', () => {
  test('rejects unauthenticated access to protected cashier deposit accounts (401)', async ({ request }) => {
    const response = await request.get(`${API_BASE}/api/v1/cashier/deposit-accounts`);
    expect(response.status()).toBe(401);
  });

  test('rejects malformed or tampered Bearer JWT tokens (401)', async ({ request }) => {
    const response = await request.get(`${API_BASE}/api/v1/wallet/balance`, {
      headers: {
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.tampered.signature',
      },
    });
    expect(response.status()).toBe(401);
  });

  test('enforces role boundary when player token accesses admin endpoints (401/403)', async ({ request }) => {
    const playerToken = process.env.TEST_PLAYER_TOKEN;
    test.skip(!playerToken, 'Set TEST_PLAYER_TOKEN in .env to run RBAC boundary test');

    const response = await request.get(`${API_BASE}/api/v1/admin/overview`, {
      headers: { Authorization: `Bearer ${playerToken}` },
    });
    expect([401, 403]).toContain(response.status());
  });
});
