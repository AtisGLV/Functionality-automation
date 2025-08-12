import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('each ckeckbox can be checked and unchecked', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Checkboxes');

  const checkboxes = page.locator('input[type="checkbox"]');
  await expect(checkboxes).toHaveCount(2);

  for (let i = 0; i < 2; i++) {
    const checkbox = checkboxes.nth(i);

    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();

  }

});

test('both checkboxes can be checked simultaneously', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Checkboxes');

  const checkboxes = page.locator('input[type="checkbox"]');
  await expect(checkboxes).toHaveCount(2);

  await checkboxes.nth(0).check();
  await checkboxes.nth(1).check();

  await expect(checkboxes.nth(0)).toBeChecked();
  await expect(checkboxes.nth(1)).toBeChecked();

});