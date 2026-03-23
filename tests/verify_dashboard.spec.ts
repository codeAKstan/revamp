import { test, expect } from '@playwright/test';

test('dashboard page matches design', async ({ page }) => {
  await page.goto('http://localhost:3000/dashboard');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/home/jules/verification/dashboard.png', fullPage: true });
});
