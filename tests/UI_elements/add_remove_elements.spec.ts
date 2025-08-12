import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.navigation('Add/Remove Elements');
  await expect(homePage.addElementButton()).toBeVisible();
});

test('an element can be added', async () => {
  await homePage.clickAddElement();
  await expect(homePage.deleteButtons()).toHaveCount(1);
});

test('an eleemnt can be deleted', async () => {
  await homePage.clickAddElement();
  await expect(homePage.deleteButtons()).toHaveCount(1);

  await homePage.clickDeleteButton(0);
  await expect(homePage.deleteButtons()).toHaveCount(0);
});

test('multiple elements can be added and deleted', async () => {
  for (let i = 0; i < 10; i++) {
    await homePage.clickAddElement();
  }
  await expect(homePage.deleteButtons()).toHaveCount(10);

  while ((await homePage.deleteButtons().count()) > 0) {
    await homePage.clickDeleteButton(0);
  }
  await expect(homePage.deleteButtons()).toHaveCount(0);
});
