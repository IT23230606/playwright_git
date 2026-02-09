import { test, expect } from '@playwright/test';

test('SauceDemo E2E Test', async ({ page }) => {
  // Open website
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Verify login success
  await expect(page.locator('.title')).toHaveText('Products');

  // Add product to cart
  await page.click('#add-to-cart-sauce-labs-backpack');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Go to cart
  await page.click('.shopping_cart_link');

  // Checkout
  await page.click('#checkout');
  await page.fill('#first-name', 'Test');
  await page.fill('#last-name', 'User');
  await page.fill('#postal-code', '600001');
  await page.click('#continue');
  await page.click('#finish');

  // Verify order
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
