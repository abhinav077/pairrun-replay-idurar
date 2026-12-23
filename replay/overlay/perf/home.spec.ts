import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/');
    // Older versions start on the list of invoices, without the total.
    await expect(page.getByText('$49,200.00').or(page.locator('body:has-text("Add New Invoice") tr.ant-table-row')).first()).toBeVisible();
  });
});
