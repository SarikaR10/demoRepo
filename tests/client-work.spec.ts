import { test, expect } from '@playwright/test';

test('Client Work link shows Client Work page text', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await page.waitForLoadState('domcontentloaded');

  await page.getByRole('menuitem', { name: 'Services' }).hover();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work')).toBeVisible();
});
