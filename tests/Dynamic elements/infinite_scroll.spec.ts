import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('infinite scroll loads new content', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Infinite scroll');
  await page.waitForSelector('body'); // Without this Firefox fails

  const initialHeight = await page.evaluate(() => document.body.scrollHeight);

    for (let i = 0; i < 3; i++) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1500); // wait for new content to load
  }

  await page.waitForTimeout(1000); // wait for content to load

  const newHeight = await page.evaluate(() => document.body.scrollHeight);

  expect(newHeight).toBeGreaterThan(initialHeight);
});