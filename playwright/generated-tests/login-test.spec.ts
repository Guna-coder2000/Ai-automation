
import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {


    await page.goto('https://example.com');

await page.locator('#username').fill('admin');

await page.locator('#password').fill('admin123');

await page.locator('#login').click();

await expect(page.locator('#dashboard')).toBeVisible();

    });
    
