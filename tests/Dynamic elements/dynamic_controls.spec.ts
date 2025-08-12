import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';



test('checkbox can be toggled and removed/restored', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigation('Dynamic Controls');

    const checkbox = page.locator('#checkbox input[type="checkbox"]');
    const removeButton = page.locator('button', { hasText: 'Remove' });
    const addButton = page.locator('button', { hasText: 'Add' });
    const message = page.locator('#message');

    await expect(checkbox).toBeVisible();

    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();

    await removeButton.click();
    await expect(checkbox).toBeHidden();
    await expect(message).toHaveText('It\'s gone!');

    await addButton.click();
    await addButton.click();
    await expect(page.locator('#checkbox')).toBeVisible(); // Constant can not be used, as the new checkbox is not the old one

});

  test('textbox can be enabled, disabled and typed into', async ({ page }) => {
    
    const homePage = new HomePage(page);
    await homePage.navigation('Dynamic Controls');

    const textbox = page.locator('#input-example input[type="text"]');
    const enableButton = page.locator('#input-example button', { hasText: 'Enable' });
    const disableButton = page.locator('#input-example button', { hasText: 'Disable' });
    const message = page.locator('#message');

    await expect(textbox).toBeDisabled();

    await enableButton.click();
    await expect(textbox).toBeEnabled();
    await expect(message).toHaveText('It\'s enabled!');

    await textbox.fill('Testing input');
    await expect(textbox).toHaveValue('Testing input');

    await disableButton.click();
    await expect(textbox).toBeDisabled();
    await expect(message).toHaveText('It\'s disabled!');
  });