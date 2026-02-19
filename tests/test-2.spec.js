// In your test file
import { loadTestData, getTestDataByUserId, filterTestData } from '../utils/csvToJsonUtil.js';
import { test, expect } from '@playwright/test';

test.describe('User Tests with CSV Data', () => {
  let testUsers;

  test.beforeAll(async () => {
    // Load all test data once
    testUsers = loadTestData('testData.csv');
    console.log('Loaded test data:', testUsers);
  });

  test('Single user test', async ({ page }) => {
    // Get specific user by ID
    const user = getTestDataByUserId(testUsers, 'A001');

    // Navigate to a test page (replace with your actual URL)
    await page.goto('data:text/html,<html><body><input id="name"/><input id="email"/><input id="phone"/></body></html>');

    await page.fill('#name', user.name);
    await page.fill('#email', user.email);
    await page.fill('#phone', user.phone);

    // Add validations
    expect(await page.inputValue('#name')).toBe(user.name);
    expect(await page.inputValue('#email')).toBe(user.email);
  });

  test('Multiple users test', async ({ page }) => {
    // Navigate to a test page
    await page.goto('data:text/html,<html><body><input id="userId"/></body></html>');

    // Filter users by criteria  
    const specificUsers = filterTestData(testUsers, user =>
      user.name.startsWith('J')
    );

    for (const user of specificUsers) {
      // Test with each filtered user
      await page.fill('#userId', user.userId);
      expect(await page.inputValue('#userId')).toBe(user.userId);

      // Clear field for next iteration
      await page.fill('#userId', '');
    }
  });

  // Data-driven tests - proper implementation
  test('Data-driven tests for all users', async ({ page }) => {
    await page.goto('data:text/html,<html><body><input id="name"/><input id="email"/></body></html>');

    for (const user of testUsers) {
      console.log(`Testing with user: ${user.name}`);
      await page.fill('#name', user.name);
      await page.fill('#email', user.email);

      // Add validation
      expect(await page.inputValue('#name')).toBe(user.name);
      expect(await page.inputValue('#email')).toBe(user.email);

      // Clear fields for next iteration
      await page.fill('#name', '');
      await page.fill('#email', '');
    }
  });
});