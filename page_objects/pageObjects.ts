import { Page, Locator } from '@playwright/test';


export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigation(linkName: string) {
    await this.page.goto('https://the-internet.herokuapp.com/');
    await this.page.getByRole('link', { name: linkName }).click();
  }


  addElementButton(): Locator {
    return this.page.getByRole('button', { name: 'Add Element' });
  }

  deleteButtons(): Locator {
    return this.page.locator('#elements >> text=Delete');
  }

  async clickAddElement() {
    await this.addElementButton().click();
  }

  async clickDeleteButton(index: number) {
    await this.deleteButtons().nth(index).click();
  }
}
