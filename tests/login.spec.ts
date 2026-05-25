import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login using POM', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('student', 'Password123');

    await expect(page).toHaveTitle('Logged In Successfully | Practice Test Automation');
});
