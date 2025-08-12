import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('form auth - can access with valid credentials', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Form Authentication');

    await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');

    await page.getByRole('button', { name: ' Login' }).click();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

});


test('form auth - can not access with invalid credentials', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Form Authentication');

    await page.getByRole('textbox', { name: 'Username' }).fill('Lizard');
    await page.getByRole('textbox', { name: 'Password' }).fill('Greenfeet');

    await page.getByRole('button', { name: ' Login' }).click();
    await expect(page.locator('#flash')).toContainText('Your username is invalid! ×');

});

