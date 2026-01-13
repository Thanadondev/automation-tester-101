// @ts-check
const { test, expect } = require('@playwright/test');
const path = require('path');

// Defined the path to our local index.html file
const appPath = 'file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/');

test.describe('🧮 Super Calculator Tests', () => {

    test.beforeEach(async ({ page }) => {
        // Go to the calculator app before each test
        await page.goto(appPath);
    });

    test('✅ Should calculate normal addition correctly', async ({ page }) => {
        // 1. Enter 10
        await page.fill('#num1', '10');
        // 2. Enter 20
        await page.fill('#num2', '20');
        // 3. Click Add (+)
        await page.click('button:text("+")');

        // 4. Check Result
        const resultText = await page.textContent('#result');
        expect(resultText).toContain('30.0');
    });

    test('❌ Should calculate large numbers correctly (Bug Hunting!)', async ({ page }) => {
        // This test represents our requirement: 600 + 600 should be 1200
        await page.fill('#num1', '600');
        await page.fill('#num2', '600');
        await page.click('button:text("+")');

        const resultText = await page.textContent('#result');

        // ⚠️ THIS TEST WILL FAIL because the app has a bug (caps at 999)
        // This confirms our automated test found the bug!
        expect(resultText).toContain('1200.0');
    });

    test('⚠️ Should handle divide by zero gracefully', async ({ page }) => {
        await page.fill('#num1', '50');
        await page.fill('#num2', '0');
        await page.click('button:text("÷")');

        const resultText = await page.textContent('#result');

        // We expect an error message or Infinity, but definitely not 0 or crash
        // The app currently returns "0.0" -> This might be considered a bug or strict req.
        // Let's say we expect "Infinity" or "Error"
        expect(resultText).not.toContain('0.0');
    });

});
