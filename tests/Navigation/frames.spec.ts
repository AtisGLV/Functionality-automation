import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('read text from all nested frames', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/');  // Function not used due to a conflict with "Frame". exact: true did not work.
    await page.getByRole('link', { name: 'Frames', exact: true }).click();
    await page.getByRole('link', { name: 'Nested Frames' }).click();


  const topFrameLocator = page.frameLocator('frame[name="frame-top"]');

  const leftBody = topFrameLocator.frameLocator('frame[name="frame-left"]').locator('body');
  await expect(leftBody).toHaveText(/LEFT/, { timeout: 5000 });

  const middleContent = topFrameLocator.frameLocator('frame[name="frame-middle"]').locator('#content');
  await expect(middleContent).toHaveText(/MIDDLE/, { timeout: 5000 });

  const rightBody = topFrameLocator.frameLocator('frame[name="frame-right"]').locator('body');
  await expect(rightBody).toHaveText(/RIGHT/, { timeout: 5000 });

  const bottomBody = page.frameLocator('frame[name="frame-bottom"]').locator('body');
  await expect(bottomBody).toHaveText(/BOTTOM/, { timeout: 5000 });
});