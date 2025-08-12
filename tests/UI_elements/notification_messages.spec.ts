import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';


test('the header changes when prompted', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Notification Messages');

  const trigger = page.locator('text=Click here');
  const flash = page.locator('#flash');

  await trigger.click();

  await expect(flash).toBeVisible({ timeout: 5000 });
  const text = (await flash.textContent()) ?? '';
  const normalized = text.trim().toLowerCase();

  expect(/successful|unsuccesful/.test(normalized)).toBe(true);
});

test('both success and failure messages can appear', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Notification Messages');

  const results = new Set();

  for (let i = 0; i < 10; i++) { // try enough times to hit both variants
    await page.locator('text=Click here').click();
    const text = (await page.locator('#flash').textContent())?.toLowerCase();

    if (text?.includes('successful')) results.add('success');
    if (text?.includes('unsuccesful')) results.add('failure');

    if (results.size === 2) break; // stop early if we saw both
  }

  expect(results.has('success')).toBe(true);
  expect(results.has('failure')).toBe(true);
});