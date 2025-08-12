import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('opening of multiple windows', async ({ page, context }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Multiple Windows');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('text=Click Here'),
    ]);

    await newPage.waitForLoadState();

    expect(newPage.url()).toContain('/windows/new');     // Check the new page's URL or content
    await expect(newPage.locator('h3')).toHaveText('New Window');
});