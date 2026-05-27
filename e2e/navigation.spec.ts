import { test, expect } from '@playwright/test';

test.describe('Page Navigation', () => {
  test('Home page renders correctly', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toHaveText('React CLI');
    await expect(page).toHaveTitle('React CLI');
  });

  test('navigates from Home to About page', async ({ page }) => {
    await page.goto('/');

    await page.click('a[href="/about"]');
    await expect(page.locator('h1')).toHaveText('About');
  });

  test('navigates from Home to Counter page', async ({ page }) => {
    await page.goto('/');

    await page.click('a[href="/counter"]');
    await expect(page.locator('h1')).toHaveText('Counter');
  });

  test('navigates back to Home via nav link', async ({ page }) => {
    await page.goto('/about');
    await page.click('a[href="/"]');
    await expect(page.locator('h1')).toHaveText('React CLI');
  });

  test('all three nav links are visible', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('nav a');
    await expect(navLinks).toHaveCount(4);
    await expect(navLinks.nth(0)).toHaveText('Home');
    await expect(navLinks.nth(1)).toHaveText('About');
    await expect(navLinks.nth(2)).toHaveText('Counter');
    await expect(navLinks.nth(3)).toHaveText('API Demo');
  });

  test('shows 404 page for unknown route', async ({ page }) => {
    await page.goto('/nonexistent');
    await expect(page.locator('h1')).toHaveText('404');
    await expect(page.getByText('Page not found')).toBeVisible();
    // 使用语义化定位避免与 nav 中的 Home 链接冲突
    await expect(page.getByRole('link', { name: 'Back to Home' })).toBeVisible();
  });
});
