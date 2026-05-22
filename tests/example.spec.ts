import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => { //tên test
  await page.goto('https://playwright.dev/'); // Đi đến trang playwright.dev

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click(); // Click vào link có chữ "Get started"

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible(); // Bất cứ phần tử nào là heading, có chữ Installation -> hiển thị trên màn hình
});
