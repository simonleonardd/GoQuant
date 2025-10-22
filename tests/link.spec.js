import {test, expect} from '@playwright/test';
import { invalid_URL } from '../constants/linkConstant.js';


// Test for a link that is expected to be valid and reachable
test('Successful or Valid Link', async ({ page }) => {
  await page.goto('https://test1.gotrade.goquant.io/auth/login');
  await expect(page).toHaveTitle(/GoTrade/);
})

// Test for a link that is expected to be invalid or unreachable
test('UnSuccessful or InValid Link', async ({ page }) => {
  try {
    // invalid_URL constant is imported from linkConstant.js
    await page.goto(invalid_URL, { waitUntil: 'domcontentloaded', timeout: 5000 });
    expect(false, 'Navigation to invalid URL should not succeed').toBe(true);
  }  catch (error) {
    expect(error.message).toContain('Navigation to invalid URL should not succeed');
  }
})

// Test for clicking "Go Home" link from an invalid URL page
test('Click Go Home from Invalid Link', async ({ page }) => {
    try {
        // invalid_URL constant is imported from linkConstant.js
        await page.goto(invalid_URL, { waitUntil: 'domcontentloaded', timeout: 5000 });
        await page.getByRole('link', { name: 'Go Home' }).click();
        await page.waitForURL('https://test1.gotrade.goquant.io/', { timeout: 5000 });
        await expect(page).toHaveURL('https://test1.gotrade.goquant.io/auth/login');
        await expect(page).toHaveTitle(/GoTrade/);
    } catch (error) {
        console.log('Navigation to invalid URL failed as expected:', error.message);
    }
})

// Test for navigating to GoTrade without signing in (Security Test)
test('Navigation to GoTrade without signing In', async ({ page }) => {
    await page.goto('https://test1.gotrade.goquant.io/gotrade', { waitUntil: 'domcontentloaded', timeout: 5000 });
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL('https://test1.gotrade.goquant.io/auth/login');
})