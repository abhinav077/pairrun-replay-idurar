import { expect, test } from '@playwright/test';

test('invoice', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/invoice/read/e00000000000000000000007');
    await expect(page.getByText('Client 07').first()).toBeVisible();
  });
});
