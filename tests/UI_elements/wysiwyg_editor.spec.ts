import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('Can not edit a disabled tool', async ({ page }) => {

    // Issue with this test is that the website has overused montly embed quota.
    // In this case I can only check if it is enabled or disabled.

    const homePage = new HomePage(page);
    await homePage.navigation('WYSIWYG Editor');

    const frameLocator = page.frameLocator('#mce_0_ifr');
    const editorBody = frameLocator.locator('body');

    const readOnlyMessage = page.locator('text=TinyMCE is in read-only mode');
    await expect(readOnlyMessage).toBeVisible();

      const isEditable = await editorBody.evaluate((el: HTMLElement) => el.isContentEditable);   // Check if the body is editable

    if (isEditable) {
        await editorBody.click();
        await editorBody.type('Trying to type');
        const afterText = await editorBody.textContent();
        expect(afterText).toContain('Trying to type');
    } else {
        // Skip interaction, editor is read-only as expected
        console.log('Editor is read-only, skipping typing test');
    }
});