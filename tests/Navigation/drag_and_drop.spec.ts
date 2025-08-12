import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('drag and drop "A" into "B"', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Drag and drop');

  await page.locator('#column-a').dragTo(page.locator('#column-b'));

  await expect(page.locator('#column-a')).toContainText('B'); // Leave it to B. Webkit loses the visual A after drop
});