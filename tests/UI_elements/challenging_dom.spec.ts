import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('the right locators for colored buttons found', async ({ page }) => {

  // The task is to find static elements for all buttons.
  // Text changes, size changes, XPath changes. 

  const homePage = new HomePage(page);
  await homePage.navigation('Challenging DOM');

  const buttons = page.locator('a.button');


  const color1 = await buttons.nth(0).evaluate(el => getComputedStyle(el).backgroundColor);
  const color2 = await buttons.nth(1).evaluate(el => getComputedStyle(el).borderColor);          // For second button, the background color also changes.
  const color3 = await buttons.nth(2).evaluate(el => getComputedStyle(el).backgroundColor);

  console.log('Button 1 background color:', color1);
  console.log('Button 2 border color:', color2);
  console.log('Button 3 background color:', color3);

  expect(color1).toBe('rgb(43, 166, 203)');  // blue
  expect(color2).toBe('rgb(151, 11, 14)');   // red (border)
  expect(color3).toBe('rgb(93, 164, 35)');   // green

});