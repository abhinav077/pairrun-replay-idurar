import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/');
    await expect(page.locator('tr.ant-table-row').first()).toBeVisible();
  });
});
