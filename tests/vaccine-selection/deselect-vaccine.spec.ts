// spec: specs/vaccine-selection-test-plan.md
// scenario: 1.3. Deselect a vaccine

import { test, expect } from '@playwright/test';

test.describe('Vaccine Selection Happy Path', () => {
  test('Deselect a vaccine', async ({ page }) => {
    // 1. Navigate to CVS.com and click Schedule a Vaccine
    await page.goto('https://www.cvs.com/');
    await page.getByRole('link', { name: 'Schedule a Vaccine' }).click();

    // 2. Fill in patient information
    await page.getByRole('textbox', { name: 'First name' }).fill('john');
    await page.getByRole('textbox', { name: 'Last name' }).fill('doe');
    await page.getByRole('textbox', { name: 'Email' }).fill('johndoe@cvs.com');
    await page.getByRole('textbox', { name: 'Mobile number (optional)' }).fill('(479) 585-8566');
    await page.getByRole('textbox', { name: 'Month' }).fill('07');
    await page.getByRole('textbox', { name: 'Day' }).fill('25');
    await page.getByRole('textbox', { name: 'Year' }).fill('2000');

    // 3. Click Continue as a guest
    await page.getByRole('button', { name: 'Continue as a guest' }).click();

    // 4. Click Add vaccines button
    await page.getByRole('button', { name: 'Add vaccines' }).click();

    // 5. Select Flu vaccine
    await page.getByRole('checkbox', { name: 'Flu' }).click();
    expect(await page.getByRole('checkbox', { name: 'Flu' }).isChecked()).toBeTruthy();

    // 6. Select COVID-19 vaccine
    await page.getByRole('checkbox', { name: 'COVID-' }).click();
    expect(await page.getByRole('checkbox', { name: 'COVID-' }).isChecked()).toBeTruthy();

    // 7. Click Add vaccines to proceed
    await page.getByLabel('Here are vaccines available to John').getByRole('button', { name: 'Add vaccines' }).click();

    // Verify vaccine selection screen displays
    await expect(page.getByRole('heading', { name: 'Hi John, select vaccines for' })).toBeVisible();
    await expect(page.getByText('John D.')).toBeVisible();

    // 8. Close cookie banner if present
    const cookieBanner = page.getByRole('dialog', { name: 'Improving your site experience' });
    if (await cookieBanner.isVisible().catch(() => false)) {
      await page.getByRole('button', { name: 'Close' }).first().click();
    }

    // 9. Click Edit vaccines to modify selection
    await page.getByRole('button', { name: 'Edit vaccines' }).click();

    // 10. Deselect Flu vaccine from dialog
    const fluCheckboxInDialog = page.locator('dialog').getByRole('checkbox', { name: 'Flu' });
    await fluCheckboxInDialog.click();
    await expect(fluCheckboxInDialog).not.toBeChecked();

    // 11. Verify COVID-19 is still selected in dialog
    const covidCheckboxInDialog = page.locator('dialog').getByRole('checkbox', { name: 'COVID-' });
    await expect(covidCheckboxInDialog).toBeChecked();

    // 12. Save changes by clicking save button
    await page.getByRole('button', { name: 'Save' }).click();

    // 13. Close the dialog by clicking close button if the save button didn't close it
    const closeButton = page.locator('dialog').getByRole('button', { name: 'Close' }).first();
    const isDialogVisible = await page.locator('dialog', { hasText: 'vaccines available' }).isVisible().catch(() => false);
    if (isDialogVisible) {
      await closeButton.click();
    }

    // Wait for dialog to disappear
    await page.locator('dialog', { hasText: 'vaccines available' }).waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});

    // 14. Verify that vaccine selection was saved with only COVID-19 selected
    // The page shows the selected vaccines for the patient in the vaccine display area
    // COVID-19 should be visible in the #usch-patient-vaccine-select element
    const vaccineSelectElement = page.locator('#usch-patient-vaccine-select');
    await expect(vaccineSelectElement.locator('text=COVID-19').first()).toBeVisible();

    // 14a. Validate that the deselected vaccine (Flu) is NOT displayed
    const fluInVaccineSelect = vaccineSelectElement.locator('text=Flu');
    await expect(fluInVaccineSelect).toHaveCount(0);

    // 15. Verify patient information persists
    await expect(page.getByText('John D.')).toBeVisible();
    
    // 16. Verify the edit button is still available to modify vaccines again
    await expect(page.getByRole('button', { name: 'Edit vaccines' })).toBeVisible();
    await page.close();
  });
});
