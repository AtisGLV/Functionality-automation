import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('text shows up upon hovering', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Hovers');

  const figures = page.locator('.figure');
  const count = await figures.count();
  expect(count).toBeGreaterThan(0);

  await figures.first().waitFor({ state: 'visible', timeout: 2000 });

  for (let i = 0; i < count; i++) {
    const figure = figures.nth(i);
    const caption = figure.locator('.figcaption');

    await figure.hover();
    await expect(caption).toBeVisible();

    const text = await caption.textContent();
    expect(text).toMatch(/name: user\d+/i);

  }

});

test('presented link works', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Hovers');

  await page.waitForSelector('.figure', { state: 'visible', timeout: 5000 });
  const figures = page.locator('.figure');
  const count = await figures.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const figure = figures.nth(i);
    const caption = figure.locator('.figcaption');

    await figure.hover();

    const link = caption.locator('a');
    const href = await link.getAttribute('href');

    expect(href, `Link href should be present for figure index ${i}`).not.toBeNull();
    expect(href).toContain('/users/');

    await Promise.all([
      page.waitForURL(new RegExp(`${href}$`)),
      link.click(),
    ]);
    await page.goBack();
  }

});
