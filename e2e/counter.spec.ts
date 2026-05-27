import { test, expect } from '@playwright/test';

test.describe('Counter Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/counter');
  });

  test('displays initial count of 0', async ({ page }) => {
    const countValue = page.getByTestId('count-value');
    await expect(countValue).toHaveText('0');
  });

  test('increments count when + button is clicked', async ({ page }) => {
    await page.click('button[aria-label="Increase count"]');
    await expect(page.getByTestId('count-value')).toHaveText('1');

    await page.click('button[aria-label="Increase count"]');
    await expect(page.getByTestId('count-value')).toHaveText('2');
  });

  test('decrements count when - button is clicked', async ({ page }) => {
    await page.click('button[aria-label="Decrease count"]');
    await expect(page.getByTestId('count-value')).toHaveText('-1');
  });

  test('+10 button increments count by 10', async ({ page }) => {
    await page.click('button:has-text("+10")');
    await expect(page.getByTestId('count-value')).toHaveText('10');
  });

  test('Reset button resets count to 0', async ({ page }) => {
    await page.click('button[aria-label="Increase count"]');
    await page.click('button[aria-label="Increase count"]');
    await expect(page.getByTestId('count-value')).toHaveText('2');

    await page.click('button:has-text("Reset")');
    await expect(page.getByTestId('count-value')).toHaveText('0');
  });

  test('sequence of operations works correctly', async ({ page }) => {
    // + + + -
    await page.click('button[aria-label="Increase count"]');
    await page.click('button[aria-label="Increase count"]');
    await page.click('button[aria-label="Increase count"]');
    await page.click('button[aria-label="Decrease count"]');
    await expect(page.getByTestId('count-value')).toHaveText('2');

    // +10
    await page.click('button:has-text("+10")');
    await expect(page.getByTestId('count-value')).toHaveText('12');

    // reset
    await page.click('button:has-text("Reset")');
    await expect(page.getByTestId('count-value')).toHaveText('0');
  });
});
