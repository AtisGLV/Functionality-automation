import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('redirect link sends user to status codes', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Redirect link');

  await page.getByRole('link', { name: 'here' }).click();

    // Wait until URL changes to expected
    await page.waitForURL('**/status_codes');

    expect(page.url()).toContain('/status_codes');

    await expect(page.locator('h3')).toHaveText('Status Codes');
});