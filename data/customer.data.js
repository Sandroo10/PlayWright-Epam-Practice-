import { randomUUID } from 'node:crypto';

export const incorrectPassword = 'incorrect-password';

export function createCustomerData() {
  return {
    first_name: 'Playwright',
    last_name: 'Customer',
    email: `playwright-${randomUUID()}@example.com`,
    password: 'Toolshop-Test7!',
    dob: '1990-01-01',
    phone: '2025550100',
    address: {
      street: 'Example Street',
      house_number: '1',
      city: 'Washington',
      state: 'DC',
      country: 'US',
      postal_code: '20001',
    },
  };
}
