import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('dynamic content changes on reload', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigation('Dynamic Content');

  const getContent = async () => {
    return page.$$eval('.row', rows =>
      rows.map(row => ({
        imgSrc: row.querySelector('img')?.getAttribute('src'),
        text: row.textContent?.trim() ?? '',
      }))
    );
  };

  const firstLoad = await getContent();
  await page.reload();
  const secondLoad = await getContent();

  const isDifferent = firstLoad.some((block, i) =>
    block.imgSrc !== secondLoad[i].imgSrc || block.text !== secondLoad[i].text
  );

  expect(isDifferent).toBe(true);
});