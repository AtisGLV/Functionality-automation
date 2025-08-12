import { test, expect } from '@playwright/test'; 

  // Nothing particularly testable.
  // Performance test for a very large DOM page.

const MAX_LOAD_TIME_MS = parseInt(process.env.MAX_LOAD_TIME_MS || '2000', 10);
const TEST_URL = 'https://the-internet.herokuapp.com/large'; // Used direct link due to separate activisation.

test('Large & Deep DOM loads within threshold', async ({ page }) => {
  const start = Date.now();
  await page.goto(TEST_URL, { waitUntil: 'load' });
  const loadTime = Date.now() - start;

  console.log(`[PERF] Large & Deep DOM loaded in ${loadTime} ms`);
  expect(loadTime).toBeLessThanOrEqual(MAX_LOAD_TIME_MS);

  // Post-load validation
  await expect(page.locator('body')).toContainText('No Siblings');

  const divCount = await page.locator('div').count();
  expect(divCount).toBeLessThan(1000);
});

