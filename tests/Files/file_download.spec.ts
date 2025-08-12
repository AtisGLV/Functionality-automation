import { test, expect } from '@playwright/test';
import { readFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

test('download txt file and verify content', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');

const fileLink = page.getByRole('link', { name: 'bb.txt' });

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    fileLink.click(),
  ]);

  // Prepare downloads folder
  const downloadFolder = './downloads';
  if (!existsSync(downloadFolder)) {
    mkdirSync(downloadFolder);
  }

  // Save file locally
  const savePath = join(downloadFolder, 'sample.txt');
  await download.saveAs(savePath);

  // Read the saved file and check content
  const content = readFileSync(savePath, 'utf-8');
  expect(content).toContain('123');
});