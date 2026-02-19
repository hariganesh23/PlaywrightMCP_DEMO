import { test } from '@playwright/test';

test('setup vaccine selection screen', async ({ page }) => {
  await page.goto('https://www.cvs.com/');
  await page.getByRole('link', { name: 'Schedule a Vaccine' }).click();
  await page.getByRole('textbox', { name: 'First name' }).fill('john');
  await page.getByRole('textbox', { name: 'Last name' }).fill('doe');
  await page.getByRole('textbox', { name: 'Email' }).fill('johndoe@cvs.com');
  await page.getByRole('textbox', { name: 'Mobile number (optional)' }).fill('(479) 585-8566');
  await page.getByRole('textbox', { name: 'Month' }).fill('07');
  await page.getByRole('textbox', { name: 'Day' }).fill('25');
  await page.getByRole('textbox', { name: 'Year' }).fill('2000');
  await page.getByRole('button', { name: 'Continue as a guest' }).click();
  await page.getByRole('button', { name: 'Add vaccines' }).click();
  await page.getByRole('checkbox', { name: 'Flu' }).check();
  await page.getByRole('checkbox', { name: 'COVID-' }).check();
  await page.getByLabel('Here are vaccines available to John').getByRole('button', { name: 'Add vaccines' }).click();
  await page.waitForLoadState('networkidle');
});
