import { expect, test } from '@playwright/test';

const productName = 'Combination Pliers';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

async function searchFor(page, query) {
  await page.getByTestId('search-query').fill(query);
  await page.getByTestId('search-submit').click();
}

async function openProduct(page) {
  await searchFor(page, productName);
  await page.getByRole('heading', { name: productName, exact: true }).click();
}

test('Find a product by its exact name', async ({ page }) => {
  await searchFor(page, productName);

  const results = page.locator('[data-test^="product-"]').getByTestId('product-name');
  await expect(results).toHaveText([productName]);
});

test('View product details', async ({ page }) => {
  await openProduct(page);

  await expect(page.getByRole('heading', { name: productName, exact: true })).toBeVisible();
  await expect(page.getByTestId('unit-price')).toBeVisible();
  await expect(page.getByTestId('product-description')).toBeVisible();
});

test('Add one product to an empty basket', async ({ page }) => {
  await openProduct(page);
  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('cart-quantity')).toHaveText('1');
  await page.getByTestId('nav-cart').click();

  const row = page.getByRole('row').filter({ hasText: productName });
  await expect(row.getByText(productName, { exact: true })).toBeVisible();
  await expect(row.getByRole('spinbutton')).toHaveValue('1');
});

test('Reject sign-in with an incorrect password', async ({ page }) => {
  await page.getByTestId('nav-sign-in').click();
  await page.getByTestId('email').fill('customer@practicesoftwaretesting.com');
  await page.getByTestId('password').fill('incorrect-password');
  await page.getByTestId('login-submit').click();

  await expect(page.getByText('Invalid email or password', { exact: true })).toBeVisible();
  await expect(page.getByTestId('login-submit')).toBeVisible();
});
