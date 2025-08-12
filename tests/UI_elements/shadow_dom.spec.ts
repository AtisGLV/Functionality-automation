import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('text in shadows can be located', async ({ page }) => {
  // The issue is that the elements are hidden
  // Visible info is not what is in code.
  // The real text is hidden in a slot.

  const homePage = new HomePage(page);
  await homePage.navigation('Shadow DOM');

  const slottedText = page.locator('span[slot="my-text"]');   // Locate the slotted span element by slot name
  await expect(slottedText).toHaveText("Let's have some different text!");   // Assert the text content of the slotted element

});

test.skip('listed text can be located', async ({ page }) => {
  // Test skipped, because I have not managed to check the list. 
  // Various approaches have failed me. 
  // Test still included as it is needed, just temporary not done.
});