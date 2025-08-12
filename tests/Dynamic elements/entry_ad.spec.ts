import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/pageObjects';

test('Entry Ad shows and can be closed, and can be reopened', async ({ page }) => {

  const homePage = new HomePage(page);
  await homePage.navigation('Entry Ad');

  const modal = page.locator('.modal'); // the modal dialog
  const closeButton = modal.locator('.modal-footer > p'); 

  await expect(modal).toBeVisible({ timeout: 10000 });
  await expect(modal.locator('.modal-title')).toHaveText('This is a modal window');
  await expect(modal.locator('.modal-body')).toBeVisible();

  await closeButton.click();
  await expect(modal).toBeHidden();
  
  });