import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';



test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigation('JavaScript Alerts');
});

test('JS Alert - accept alert', async ({ page }) => {
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('I am a JS Alert');
        await dialog.accept();
    });

    await page.click('button:has-text("Click for JS Alert")');
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

test('JS Confirm - accept confirm', async ({ page }) => {
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('I am a JS Confirm');
        await dialog.accept();
    });

    await page.click('button:has-text("Click for JS Confirm")');
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('JS Confirm - dismiss confirm', async ({ page }) => {
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('I am a JS Confirm');
        await dialog.dismiss();
    });

    await page.click('button:has-text("Click for JS Confirm")');
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test('JS Prompt - accept prompt with text', async ({ page }) => {
    const promptInput = 'Confused Salamander';

    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('I am a JS prompt');
        await dialog.accept(promptInput);
    });

    await page.click('button:has-text("Click for JS Prompt")');
    await expect(page.locator('#result')).toHaveText(`You entered: ${promptInput}`);
});

test('JS Prompt - dismiss prompt', async ({ page }) => {
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toBe('I am a JS prompt');
        await dialog.dismiss();
    });

    await page.click('button:has-text("Click for JS Prompt")');
    await expect(page.locator('#result')).toHaveText('You entered: null');
});
