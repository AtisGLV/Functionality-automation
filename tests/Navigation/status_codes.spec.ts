import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('all the links in status codes work', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Status codes');

      const links = await page.locator('.example > ul > li > a').all();

  for (let i = 0; i < links.length; i++) {
    const link = links[i];
    const expectedStatus = await link.innerText();

    await link.click();
    await page.waitForLoadState('load'); // wait for page to load fully

    const url = page.url();
    expect(url).toContain(expectedStatus);

    const message = await page.locator('.example > p').innerText();
    expect(message).toContain(expectedStatus);

    await page.goBack();
    await page.waitForLoadState('load'); // wait for the status codes page to load before next iteration
  }
});
    