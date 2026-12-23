import { expect, test } from '@playwright/test';

test('invoices', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/invoice');
    // The app sorts by a field invoices don't have, so which 10 of the 40 come first can change.
    await expect(page.locator('tr.ant-table-row')).toHaveCount(10);
  });
});
