
import { test, expect } from '@playwright/test';

test('Strona główna', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await expect(page.getByText('Klawiatura').first()).toBeVisible();
  await expect(page.getByText('Mysz').first()).toBeVisible();
  await expect(page.getByText('Monitor').first()).toBeVisible();
  await expect(page.getByText('Słuchawki').first()).toBeVisible();
});

test('Strona produktu', async ({ page }) => {
  await page.goto('http://localhost:4200/product/2');

  await expect(page.getByRole('heading', { name: 'Mysz' })).toBeVisible();
});

test('Dodawanie produktu do koszyka', async ({ page }) => {
  await page.goto('http://localhost:4200/product/2');

  await page.getByTestId('dodajDoKoszyka').click();

  await page.getByTestId('Koszyk').click();

  await expect(page.getByText('Mysz - 99 zł')).toBeVisible();
});

test('Strona płatności', async ({ page }) => {
  await page.goto('http://localhost:4200/payment');

  await expect(page).toHaveURL(/payment/);
});

test('Strona koszyka', async ({ page }) => {
  await page.goto('http://localhost:4200/cart');

  await expect(page).toHaveURL(/cart/);
});
