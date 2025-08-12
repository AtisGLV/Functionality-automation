import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';


test('menu is located and first option is disabled', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('JQuery UI Menus');

  const disabledItem = page.locator('li.ui-state-disabled > a', { hasText: 'Disabled' });

  await expect(disabledItem).toBeVisible(); 
});

test('navigate through enabled menu items via hover/click', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('JQuery UI Menus');

  const menu = page.locator('#menu');

  const enabled = menu.getByText('Enabled');
  await enabled.hover();

  const downloads = menu.getByText('Downloads');
  await expect(downloads).toBeVisible();
  await downloads.hover();

  const csvOption = menu.getByText('CSV'); 
  await csvOption.click();

  await expect(csvOption).toBeVisible();
});