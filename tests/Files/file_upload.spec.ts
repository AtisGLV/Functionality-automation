import { test, expect } from '@playwright/test';
import path from 'path';
import { HomePage } from '../../page_objects/pageObjects';

test('upload file and verify upload success', async ({ page }) => {

      const homePage = new HomePage(page);
  await homePage.navigation('File upload');

  const filePath = path.resolve(__dirname, '../__upload/lizard.txt.txt');

  await page.setInputFiles('#file-upload', filePath);

  await page.click('#file-submit');

  await expect(page.locator('h3')).toHaveText('File Uploaded!');

  await expect(page.locator('#uploaded-files')).toHaveText('lizard.txt.txt');
});