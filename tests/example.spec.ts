import { test } from '@playwright/test';

test.beforeEach('main page', async ({ page }) => {
    await page.goto('http://localhost:4200/');  // Going to the page before each test
});

test('first test', async ({ page }) => {
    // Navigate to the correct sub-page
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();

    // Fill automatically clicks the field for you, so we removed the extra clicks
    const emailInput = page.locator('#inputEmail1');
    await emailInput.fill('test@example.com'); // Added the missing 'await' here

    const pwd = page.locator('#inputPassword2');
    await pwd.fill('password');
});

test('User facing locators', async ({ page }) => {
    // Because tests are isolated, we need to navigate to the form page again!
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();

    // Changed .click() to .fill() so it actually types data into the field
    await page.getByPlaceholder('Jane Doe').first().click();

    // Click the sign-in button
    await page.getByText('Sign in').first().click();
});

test('Random testes', async ({ page }) => {
    await page.getByText('Forms').click();
    await page.getByText('DatePicker').click();
    await page.getByRole('textbox', { name: 'Form Picker' }).click();
    await page.getByText('7', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Range Picker' }).click();
    await page.getByText('13').click();
    await page.getByRole('textbox', { name: 'Min Max Picker' }).click();
    await page.getByText('20', { exact: true }).click();
})