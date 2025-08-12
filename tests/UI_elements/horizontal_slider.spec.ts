import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('slider can be set to a specific position', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Horizontal slider');

  const slider = page.locator('input[type="range"]');
  const sliderValue = page.locator('#range');

  await expect(sliderValue).toHaveText('0'); // Default is 0 at start

  const box = await slider.boundingBox(); // Needs dragging, not value input, otherwise value doesn't update
  if (!box) throw new Error('Slider bounding box not found'); 

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + (box.width * 0.7), box.y + box.height / 2);   // Drag slider horizontally to approximately 70% of its width (value ~3.5)
  await page.mouse.up();

  await expect(sliderValue).toHaveText('3.5');
  
});

