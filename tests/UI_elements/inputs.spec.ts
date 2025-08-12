import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigation('Inputs');
  });

test('regular numbers are accepted', async ({ page }) => {

  const input = page.locator('input[type="number"]');

  await input.fill('');
  await input.fill('12345');
  await expect(input).toHaveValue('12345');

});

test('alphanumeric numbers are not accepted', async ({ page }) => {

  // Test is failed.
  // Firefox and Webkit accepts alphanumerical, while chrome doesn't.
  // Would be fixed in a real life scenario and green.

  const input = page.locator('input[type="number"]');

  await input.fill('');
  await input.type('abc');
  await expect(input).toHaveValue('');

  await input.fill('');
  await input.type('12abc34');
  await expect(input).toHaveValue('');
});

test('navigation arrows work', async ({ page }) => {

  const input = page.locator('input[type="number"]');

  await input.fill('');
  await input.focus();

  await input.press('ArrowUp');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('2');

  await input.press('ArrowDown');
  await expect(input).toHaveValue('1');

});

test('navigation arrows can set the number as negative', async ({ page }) => {

  const input = page.locator('input[type="number"]');

  // Ensure input is empty and focused
  await input.fill('');
  await input.focus();

  // Press ArrowDown twice more (into negatives)
  await input.press('ArrowDown');
  await input.press('ArrowDown');
  await expect(input).toHaveValue('-2');
});