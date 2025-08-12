import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('Typos page visual snapshot', async ({ page }) => {
  // Should be a very easy test to see if a single error has appeared.
  // That would mean entering the whole website in as text for comparison.
  // Not to do that, snapshot function is used.
  // All correct snapshots are saved and new get compared to correct ones.
  // Meaning that the test will fail if there is a spelling mistake.
  // Tests fail often, that is expected.

  const homePage = new HomePage(page);
  await homePage.navigation('Typos');

  await page.locator('div.example').waitFor();

  const mainContent = page.locator('div.example');
  expect(await mainContent.screenshot()).toMatchSnapshot('typos-page.png'); // Takes screenshot and compares to saved screenshots
});