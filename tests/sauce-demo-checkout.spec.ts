import { test, expect } from '@playwright/test';

test('Checkout flow with two items', async ({ page }) => {
  // Navigate to the website
  await page.goto('https://www.saucedemo.com/');

  // Login with standard_user
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Verify we are on the inventory page
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Add two items to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  // Verify cart badge shows 2 items
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  // Go to cart
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // Verify both items are in the cart
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();

  // Proceed to checkout
  await page.locator('[data-test="checkout"]').click();

  // Fill checkout information
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Doe');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  // Verify we are on the checkout overview page
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

  // Verify the Finish button is visible
  const finishButton = page.locator('[data-test="finish"]');
  await expect(finishButton).toBeVisible();
  await expect(finishButton).toBeEnabled();
});
