import { expect, test } from '@playwright/test';

const API_URL = 'https://practice.expandtesting.com/notes/api';

test('health check says the API is running', { tag: ['@api'] }, async ({ request }) => {
  const response = await request.get(`${API_URL}/health-check`);

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ success: true, message: 'Notes API is Running' });
});

// 2. notes cannot be read without a login
test('notes cannot be read without a login', { tag: ['@api'] }, async ({ request }) => {
  const response = await request.get(`${API_URL}/notes`);

  expect(response.status()).toBe(401);
  expect(await response.json()).toMatchObject({
    success: false,
    message: 'No authentication token specified in x-auth-token header',
  });
});

// 3. login fails with a wrong password
test('login fails with a wrong password', { tag: ['@api'] }, async ({ request }) => {
  const response = await request.post(`${API_URL}/users/login`, {
    data: { email: 'nobody@example.com', password: 'wrong-password' },
  });
  expect(response.status()).toBe(401);
  expect(await response.json()).toMatchObject({
    success: false,
    message: 'Incorrect email address or password',
  });
});

// 4. login fails with a badly formed email
test('login fails with a badly formed email', { tag: ['@api'] }, async ({ request }) => {
  const response = await request.post(`${API_URL}/users/login`, {
    data: { email: 'wrong-password', password: '...' },
  });
  expect(response.status()).toBe(400);
  expect(await response.json()).toMatchObject({
    success: false,
    message: 'A valid email address is required',
  });
});
