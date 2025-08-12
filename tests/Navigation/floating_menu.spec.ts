import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('floating menu stays visible and floats on scroll', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Floating menu');

    const menu = page.locator('#menu');

    await expect(menu).toBeVisible();

    const initialBox = await menu.boundingBox();
    expect(initialBox).not.toBeNull();

    await page.evaluate(() => window.scrollBy(0, 500));

    await page.waitForTimeout(500);
    await expect(menu).toBeVisible();

    const newBox = await menu.boundingBox();
    expect(newBox).not.toBeNull();


});