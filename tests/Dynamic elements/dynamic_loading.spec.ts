import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

// For Playwright, both of these tests are the same - there is no technical difference for toBeVisible

test('dynamic loading 1 - hidden element becomes visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigation('Dynamic Loading');
    await page.click('a[href="/dynamic_loading/1"]');

    await page.click('button');

    const helloWorld = page.locator('#finish h4');
    await expect(helloWorld).toBeVisible({ timeout: 10000 });
    await expect(helloWorld).toHaveText('Hello World!');
});

test('dynamic loading 2 - element appears in DOM', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigation('Dynamic Loading');
    await page.click('a[href="/dynamic_loading/2"]');

    await page.click('button');


    const helloWorld = page.locator('#finish h4');
    await expect(helloWorld).toBeVisible({ timeout: 10000 });
    await expect(helloWorld).toHaveText('Hello World!');
});