import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Sign Up', exact: true }).click();
  const page1 = await page1Promise;
  await page.getByRole('link', { name: 'Courses', exact: true }).click();
  await page.getByRole('button', { name: 'Automation' }).click();
  await page.getByRole('button', { name: 'API Testing' }).click();
  console.log('Test completed');
});