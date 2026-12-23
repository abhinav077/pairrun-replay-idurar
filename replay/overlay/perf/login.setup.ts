import { expect, test as setup } from '@playwright/test';

// The owner the app's own setup makes, in pairrun's throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('admin@admin.com');
  await page.locator('input[type="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page).not.toHaveURL(/login/);
  // Right after the login the app asks for /api/api/setup/status and shows an error until it is reloaded.
  await page.goto('/');
  // Older versions start on the list of invoices, without the total.
  await expect(page.getByText('$49,200.00').or(page.locator('body:has-text("Add New Invoice") tr.ant-table-row')).first()).toBeVisible();
});
