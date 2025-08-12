import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('The image does not move out of bounds', async ({ page }) => {

  // Page presents dynamic content that shifts places.

  await page.setViewportSize({ width: 1280, height: 720 }); // Random size setting for standartization

  const homePage = new HomePage(page);
  await homePage.navigation('Shifting content');

  await page.getByRole('link', { name: 'Example 2: An image' }).click();
  await page.getByRole('paragraph').filter({ hasText: 'To load it randomly, append ?' }).getByRole('link').click();


  const image = page.locator('img.shift');
  const box = await image.boundingBox();
  expect(box).not.toBeNull();

  const correctPosition = { x: 155, y: 336.65625 }; // One of the positions taken as "right one."
  expect(box.x).toBe(correctPosition.x);   // Fail if not exactly at the correct position. Arbitrary underlining by VS.
});
