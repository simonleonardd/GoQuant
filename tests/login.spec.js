import {expect, test} from '@playwright/test';
import { valid_URL } from '../constants/linkConstant.js';
import { LoginPage } from '../pages/loginPage.js';
import { valid_UserEmail, valid_Password, invalid_UserEmail, invalid_Password } from '../constants/loginConstant.js';

// Test for successful login page navigation using valid credentials
test('Successful Login Page Navigation', async ({page}) => {
    const loginPage = new LoginPage(page);
    await page.goto(valid_URL);
    await loginPage.login(valid_UserEmail, valid_Password);
    await expect(page).toHaveURL('https://test1.gotrade.goquant.io/gotrade', {timeout: 5000});
});

// Test for invalid login attempt with incorrect userEmail
test('Invalid userEmail Login Attempt ', async ({page}) => {
    const loginPage = new LoginPage(page);
    await page.goto(valid_URL);
    await loginPage.login(invalid_UserEmail, valid_Password);
    const errorPopup = page.locator('//div[contains(@role, "alert")]//div[contains(text(), "The user was not found in the system")]');
    await expect(errorPopup).toBeVisible({timeout: 5000});
    await expect(errorPopup).toHaveText('The user was not found in the system');
})

// Test for invalid login attempt with incorrect password
test('Invalid Password Login Attempt ', async ({page}) => {
    const loginPage = new LoginPage(page);
    await page.goto(valid_URL);
    await loginPage.login(valid_UserEmail, invalid_Password);
    const errorPopup = page.locator('//div[contains(@role, "alert")]//div[contains(text(), "The password is invalid")]');
    await expect(errorPopup).toBeVisible({timeout: 5000});
    await expect(errorPopup).toHaveText('The password is invalid');
})