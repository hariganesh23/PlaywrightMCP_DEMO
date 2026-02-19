const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

let browser;
let page;

Before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
});

After(async () => {
  await browser.close();
});

Given('I navigate to CVS.com vaccine scheduling', async () => {
  await page.goto('https://www.cvs.com/vaccine-appointment');
});

Given('I fill in patient information with first name {string} and last name {string}', async (firstName, lastName) => {
  await page.fill('input[name="firstName"]', firstName);
  await page.fill('input[name="lastName"]', lastName);
});

Given('I complete the patient form with email {string} and mobile {string}', async (email, mobile) => {
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="phone"]', mobile);
});

Given('I enter date of birth as {string}', async (dob) => {
  await page.fill('input[name="dateOfBirth"]', dob);
});

When('I click Continue as a guest button', async () => {
  await page.click('button:has-text("Continue as Guest")');
  await page.waitForNavigation({ timeout: 5000 });
});

When('I click Add vaccines button', async () => {
  await page.click('button:has-text("Add Vaccines")');
});

When('I select the {string} vaccine checkbox', async (vaccineName) => {
  await page.check(`input[value="${vaccineName}"]`);
});

When('I click Add vaccines to proceed to vaccine selection screen', async () => {
  await page.click('button:has-text("Add Vaccines")');
  await page.waitForSelector('text=select vaccines for');
});

Then('I should see the vaccine selection screen with heading {string}', async (heading) => {
  const headingElement = page.locator(`text=${heading}`);
  await expect(headingElement).toBeVisible();
});

Then('I should see patient name {string} displayed', async (patientName) => {
  const nameElement = page.locator(`text=${patientName}`);
  await expect(nameElement).toBeVisible();
});

When('I click Edit vaccines button', async () => {
  await page.click('button:has-text("Edit Vaccines")');
  await page.waitForSelector('[role="dialog"]');
});

When('I deselect the {string} vaccine from the dialog', async (vaccineName) => {
  await page.uncheck(`[role="dialog"] input[value="${vaccineName}"]`);
});

Then('the {string} vaccine should be unchecked in the dialog', async (vaccineName) => {
  const checkbox = page.locator(`[role="dialog"] input[value="${vaccineName}"]`);
  await expect(checkbox).not.toBeChecked();
});

Then('the {string} vaccine should remain checked in the dialog', async (vaccineName) => {
  const checkbox = page.locator(`[role="dialog"] input[value="${vaccineName}"]`);
  await expect(checkbox).toBeChecked();
});

When('I click Save button', async () => {
  await page.click('button:has-text("Save")');
  await page.waitForNavigation({ timeout: 5000 });
});

When('I close the vaccine selection dialog if visible', async () => {
  const dialog = page.locator('[role="dialog"]');
  if (await dialog.isVisible()) {
    await page.click('button[aria-label="Close"]');
  }
});

Then('I should see {string} vaccine displayed in the vaccine selection area', async (vaccineName) => {
  const vaccine = page.locator(`text=${vaccineName}`);
  await expect(vaccine).toBeVisible();
});

Then('I should not see {string} vaccine displayed in the vaccine selection area', async (vaccineName) => {
  const vaccine = page.locator(`text=${vaccineName}`);
  await expect(vaccine).not.toBeVisible();
});

Then('the vaccine deselection should be successfully saved', async () => {
  const successMessage = page.locator('text=saved');
  await expect(successMessage).toBeVisible({ timeout: 3000 });
});

Then('patient information {string} should persist', async (patientName) => {
  const name = page.locator(`text=${patientName}`);
  await expect(name).toBeVisible();
});

Then('the Edit vaccines button should be available', async () => {
  const editButton = page.locator('button:has-text("Edit Vaccines")');
  await expect(editButton).toBeEnabled();
});