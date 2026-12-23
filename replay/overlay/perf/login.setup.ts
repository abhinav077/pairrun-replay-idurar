import { expect, test as setup } from '@playwright/test';

// The owner the app's own setup makes, in pairrun's throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/login');
  await page.locator('input[type="email"]').fill('admin@admin.com');
  await page.locator('input[type="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page).not.toHaveURL(/login/);
  await expect(page.locator('tr.ant-table-row').first()).toBeVisible();
});
