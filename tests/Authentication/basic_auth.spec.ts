import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

const credentials = {
    valid: { username: 'admin', password: 'admin' },
    invalid: { username: 'wrong', password: 'wrong' }
};

test('basic auth - can access with valid credentials', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: credentials.valid
    });
    const page = await context.newPage();

    const homePage = new HomePage(page);
    await homePage.navigation('Basic Auth');

    await expect(page.locator('p'))
        .toContainText('Congratulations! You must have the proper credentials.');

    await context.close();
});

test('basic auth - can not access with invalid credentials', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: credentials.invalid
    });
    const page = await context.newPage();

    const homePage = new HomePage(page);
    await homePage.navigation('Basic Auth');

    await expect(page.locator('body')).toContainText('Not authorized');

    await context.close();
});
