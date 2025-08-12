import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('mo option is selected by default', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Dropdown');

  const dropdown = page.locator('#dropdown');
  await expect(dropdown).toHaveValue('');

});

test('each option can be selected', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Dropdown');

  const dropdown = page.locator('#dropdown');

  await dropdown.selectOption('1');
  await expect(dropdown).toHaveValue('1');

  await dropdown.selectOption('2');
  await expect(dropdown).toHaveValue('2');

});
