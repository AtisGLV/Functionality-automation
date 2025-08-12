import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('all elements are on page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigation('Disappearing elements');

  const expectedLinks = ['Home', 'About', 'Contact Us', 'Portfolio', 'Gallery'];

  // Wait for at least one expected link to be visible to reduce flakiness
  await expect(page.locator('ul li a', { hasText: expectedLinks[0] })).toBeVisible({ timeout: 5000 });

  const navLinks = await page.$$eval('ul li a', els =>
    els.map(el => el.textContent?.trim() || '')
  );

  expectedLinks.forEach(link => {
    expect(navLinks).toContain(link);
  });
});
