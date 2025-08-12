import { test, expect, Browser } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';


test('page can be opened', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('A/B Testing');
  await expect(page.getByText('Also known as split testing.')).toBeVisible();

});

test('both versions are present', async ({ browserName, playwright }) => {

  // This page randomly shows 2 different versions.
  // Test runs 4 times to catch both versions appearing at least once.
  // There is a 6% chance of false negative if the same version appears repeatedly.
  // Raising the amount of runs would prolong daily autotest.

  const browser: Browser = await playwright[browserName].launch(); // Browser will be launched several times to ensure new sessions.
  const results = new Set();

  for (let i = 0; i < 4; i++) {
    const context = await browser.newContext();
    const page = await context.newPage();

    const homePage = new HomePage(page);
    await homePage.navigation('A/B Testing');

    await page.waitForSelector('h3', { state: 'visible' });
    const content = await page.textContent('h3');

    if (content) {
      if (content === 'Control.' || content === 'A/B Test Control') {
        results.add('Version_A'); // Adds Version_A to set when sees it.
      } else if (content === 'A/B Test Variation 1' || content === 'Version 1') {
        results.add('Version_B'); // Adds Version_B to set when sees it.
      } else {
        results.add(content);
      }

    }

    await context.close();

  }

  await browser.close();

  expect(results.has('Version_A')).toBe(true);
  expect(results.has('Version_B')).toBe(true);
  
});