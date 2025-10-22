import {expect, test} from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { valid_UserEmail, valid_Password } from '../constants/loginConstant.js';
import { goMarketLocators } from '../locators/goMarketLocators.js';
import fs from 'fs';

test.beforeEach(async ({page}) => {
    await page.goto('https://test1.gotrade.goquant.io/auth/login');
    const loginPage = new LoginPage(page);
    await loginPage.login(valid_UserEmail, valid_Password);
})

// Test for choosing BCHUSDT from exchanges in GoMarket
test('Choose BCHUSDT from exchanges', async ({page}) => {

    await expect(page).toHaveURL('https://test1.gotrade.goquant.io/gotrade', {timeout: 5000});
    await page.goto('https://test1.gotrade.goquant.io/gomarket', {timeout: 6000});
    const marketDataPopup = page.locator(goMarketLocators.goMarketDataPopup);
    await page.waitForTimeout(2000);
    if (await marketDataPopup.count() > 0) {
        await marketDataPopup.waitFor({ state: 'visible', timeout: 5000 });
        await marketDataPopup.click({ force: true });
    }
    await page.waitForTimeout(10000);
    await page.locator(goMarketLocators.symbolsDropdown).click();
    await page.getByPlaceholder(goMarketLocators.searchSymbolInput).fill('BCHUSDT');
    await page.waitForTimeout(3000);
    await page.locator(goMarketLocators.symbolOption('BCHUSDT'), { state: 'visible', timeout: 5000 }).click();
    const selectedSymbol = page.locator(goMarketLocators.selectedSymbol('BCHUSDT'));
    await expect(selectedSymbol).toBeVisible();
})

// Adding a symbol to the chart
test('Add new symbol ', async ({page}) => {
    await expect(page).toHaveURL('https://test1.gotrade.goquant.io/gotrade', {timeout: 5000});
    await page.goto('https://test1.gotrade.goquant.io/gomarket', {timeout: 6000});
    const marketDataPopup = page.locator(goMarketLocators.goMarketDataPopup);
    await page.waitForTimeout(2000);
    if (await marketDataPopup.count() > 0) {
        await marketDataPopup.waitFor({ state: 'visible', timeout: 5000 });
        await marketDataPopup.click({ force: true });
    }
    await page.locator('//span[contains(text(),"Add")]').click();
    await page.locator('//span[contains(text(),"BCHUSDT")]').click();
    const chart = page.locator('.min-w-fit');
    const currentScreenshot = await chart.screenshot();
    const existingScreenshot = fs.readFileSync('screenshots/gomarket_add_symbol.png');
    expect(currentScreenshot).toEqual(existingScreenshot);
})

// After enabling discovery mode, verify symbols in dropdown
test('Enabling discovery mode and viewing symbols in dropdown', async ({page}) => {
    await expect(page).toHaveURL('https://test1.gotrade.goquant.io/gotrade', {timeout: 5000});
    await page.goto('https://test1.gotrade.goquant.io/gomarket', {timeout: 6000});
    const marketDataPopup = page.locator(goMarketLocators.goMarketDataPopup);
    await page.waitForTimeout(2000);
    if (await marketDataPopup.count() > 0) {
        await marketDataPopup.waitFor({ state: 'visible', timeout: 5000 });
        await marketDataPopup.click({ force: true });
    }
    await page.waitForTimeout(10000);
    await page.getByLabel('Discovery Mode').click();
    await page.locator(goMarketLocators.symbolDiscovery).click();
    const chart = page.locator('//div[contains(@class,"z-50 w-72")]');
    const currentScreenshot = await chart.screenshot();
    const existingScreenshot = fs.readFileSync('screenshots/gomarket_discovery_mode.png');
    expect(currentScreenshot).toEqual(existingScreenshot);
    // await expect().toBe('checked');
})