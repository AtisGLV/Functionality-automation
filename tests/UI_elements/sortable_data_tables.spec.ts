import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test.beforeEach(async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigation('Sortable Data Tables');
  await page.waitForSelector('#table1');
});


test('all the right headers are visible', async ({ page }) => {

  const headers = await page.$$eval('#table1 thead tr th', ths =>
    ths.map(th => th.textContent?.trim())
  );

  expect(headers).toEqual([
    "Last Name",
    "First Name",
    "Email",
    "Due",
    "Web Site",
    "Action",
  ]);
});

test('Sorting by name works both ways', async ({ page }) => {

  const getFirstName = async () => {
    return (await page.locator('#table1 tbody tr:first-child td:nth-child(2)').textContent())?.trim() ?? ''; // helper getting the first name in table
  };

  await page.locator('#table1 th:nth-child(2)').click(); // Sorts by alphabetical ascending.
  let firstName = await getFirstName();
  await expect(async () => {
    const text = await getFirstName();
    expect(text).toBe('Frank');
  }).toPass();

  await page.locator('#table1 th:nth-child(2)').click(); // Sorts by alphabetical descending.
  firstName = await getFirstName();
  await expect(async () => {
    const text = await getFirstName();
    expect(text).toBe('Tim');
  }).toPass();
});