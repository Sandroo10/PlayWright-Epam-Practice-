import { expect } from '@playwright/test';
import { createBdd, test as base } from 'playwright-bdd';
import { createCustomerData } from '../data/customer.data.js';
import { BasketPage } from '../pages/basket.page.js';
import { CatalogPage } from '../pages/catalog.page.js';
import { ProductDetailsPage } from '../pages/product-details.page.js';
import { SignInPage } from '../pages/sign-in.page.js';

export const test = base.extend({
  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
  basketPage: async ({ page }, use) => {
    await use(new BasketPage(page));
  },
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  registeredCustomer: async ({ request }, use) => {
    const data = createCustomerData();
    const registration = await request.post(
      'https://api.practicesoftwaretesting.com/users/register',
      {
        data,
      },
    );
    expect(registration.status(), 'Toolshop should register a fresh test customer').toBe(201);
    await use({ email: data.email });
  },
});

export const { Given, When, Then } = createBdd(test);
