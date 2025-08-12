import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';
import { readFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const credentials = {
    valid: { username: 'admin', password: 'admin' },
};

test('secure files can be downloaded', async ({ browser }) => {

    const context = await browser.newContext({
        httpCredentials: credentials.valid
    });
    const page = await context.newPage();

    const homePage = new HomePage(page);
    await homePage.navigation('Secure File Download');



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