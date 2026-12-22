import { expect } from '@playwright/test';
import { incorrectPassword } from '../data/customer.data.js';
import { Given, When, Then } from '../fixtures/toolshop.fixtures.js';

Given('the Toolshop catalog contains {string}', async ({ catalogPage }, _productName) => {
  await catalogPage.open();
});

When('a shopper searches for {string}', async ({ catalogPage }, productName) => {
  await catalogPage.search(productName);
});

Then('the results include {string}', async ({ catalogPage }, productName) => {
  await expect(catalogPage.productNamed(productName).first()).toBeVisible();
});

Then('no other products appear in the results', async ({ catalogPage }) => {
  await expect(catalogPage.productNames).toHaveCount(1);
});

Given('{string} is listed in the catalog', async ({ catalogPage }, productName) => {
  await catalogPage.open();
  await catalogPage.search(productName);
  await expect(catalogPage.productNamed(productName)).toBeVisible();
});

When('a shopper opens the product details for {string}', async ({ catalogPage }, productName) => {
  await catalogPage.openProduct(productName);
});

Then(
  'the details identify the product as {string}',
  async ({ productDetailsPage }, productName) => {
    await expect(productDetailsPage.heading(productName)).toBeVisible();
  },
);

Then('the details show its price and description', async ({ productDetailsPage }) => {
  await expect(productDetailsPage.price).toBeVisible();
  await expect(productDetailsPage.description).toBeVisible();
});

Given('a shopper has an empty basket', async ({ catalogPage, basketPage }) => {
  await catalogPage.open();
  await expect(basketPage.indicator).toBeHidden();
});

Given(
  '{string} is available to add to the basket',
  async ({ catalogPage, productDetailsPage }, productName) => {
    await catalogPage.search(productName);
    await catalogPage.openProduct(productName);
    await expect(productDetailsPage.addToBasketButton).toBeEnabled();
  },
);

When('the shopper adds one {string} to the basket', async ({ productDetailsPage }, productName) => {
  await expect(productDetailsPage.heading(productName)).toBeVisible();
  await productDetailsPage.addToBasket();
});

Then('the basket indicator shows one item', async ({ basketPage }) => {
  await expect(basketPage.indicator).toHaveText('1');
});

Then('the basket lists {string} with a quantity of one', async ({ basketPage }, productName) => {
  await basketPage.openFromNavigation();
  await expect(basketPage.productLabel(productName)).toBeVisible();
  await expect(basketPage.quantityFor(productName)).toHaveValue('1');
});

Given(
  'a registered customer is signed out',
  async ({ catalogPage, signInPage, registeredCustomer }) => {
    expect(registeredCustomer.email).toBeTruthy();
    await catalogPage.open();
    await expect(signInPage.link).toBeVisible();
  },
);

When(
  'the customer attempts to sign in with their registered email and an incorrect password',
  async ({ signInPage, registeredCustomer }) => {
    await signInPage.openFromNavigation();
    await signInPage.signIn(registeredCustomer.email, incorrectPassword);
  },
);

Then('the shop reports that the email or password is invalid', async ({ signInPage }) => {
  await expect(signInPage.invalidCredentialsMessage).toBeVisible();
});

Then('the customer remains on the sign-in page', async ({ page, signInPage }) => {
  await expect(page).toHaveURL(/\/auth\/login(?:[?#]|$)/);
  await expect(signInPage.submitButton).toBeVisible();
});
