import { test, expect } from '@playwright/test';

test('products endpoint returns a successful JSON response', async ({ request }) => {
  const response = await request.get('/products');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

test('categories endpoint returns a successful JSON response', async ({ request }) => {
  const response = await request.get('/categories');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(Array.isArray(await response.json())).toBe(true);
});

test('an unknown product returns not found', async ({ request }) => {
  const response = await request.get('/products/nonexistent-product-id');
  expect(response.status()).toBe(404);
});
