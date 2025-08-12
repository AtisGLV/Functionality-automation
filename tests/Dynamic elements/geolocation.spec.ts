import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';


test('geolocation returns some coordinates', async ({ browser }) => {

  const context = await browser.newContext({  // Gives permission to the browser to access location
    permissions: ['geolocation'],
  });
  await context.setGeolocation({ latitude: 40.7128, longitude: -74.0060 });

  const page = await context.newPage();
  const homePage = new HomePage(page);
  await homePage.navigation('Geolocation');

  await page.click('button'); 
  await expect(page.locator('#lat-value')).toHaveText(/^-?\d+\.\d+$/);
  await expect(page.locator('#long-value')).toHaveText(/^-?\d+\.\d+$/);
});

test('geolocation page logs returned coordinates', async ({ browser }) => {

    const context = await browser.newContext({
        permissions: ['geolocation'],
    });
    await context.setGeolocation({ latitude: 40.7128, longitude: -74.0060 });

    const page = await context.newPage();
    const homePage = new HomePage(page);
    await homePage.navigation('Geolocation');

    await page.click('button'); 

    const lat = await page.textContent('#lat-value');
    const long = await page.textContent('#long-value');

    console.log('Latitude:', lat);     // Can't predict what coordinates will be for everyone, so just log them.
    console.log('Longitude:', long);

    expect(lat?.trim().length).toBeGreaterThan(0);
    expect(long?.trim().length).toBeGreaterThan(0);
});