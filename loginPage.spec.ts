import { test, expect } from '@playwright/test';

test('Validate successful login', async ({ page }) => {
  // 1. Navigate to the application
  await page.goto('https://www.saucedemo.com/');

  // 2. Enter username and password
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  // 3. Click the Login button
  await page.locator('#login-button').click();

  // 4. Verify successful login by checking the Products page
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');

  // 5. Take a screenshot
  await page.screenshot({
    path: 'screenshots/successful-login.png',
    fullPage: true
  });
});
