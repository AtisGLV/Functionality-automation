import { test, expect, Locator } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

let homePage: HomePage;
let inputLocator: Locator;
let resultLocator: Locator;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.navigation('Key presses');

  inputLocator = page.locator('input');
  resultLocator = page.locator('#result');
});

test('text can be entered', async () => {
  const text = '20 Liz0rds in a blizord?!@#!@$!';
  await inputLocator.fill(text);
  await expect(inputLocator).toHaveValue(text);
});

test('displays pressed characters', async () => {
  await inputLocator.press('T');
  await expect(resultLocator).toHaveText('You entered: T');
});

test('displays pressed function keys', async () => {
  await inputLocator.press('Escape');
  await expect(resultLocator).toHaveText('You entered: ESCAPE');
});
