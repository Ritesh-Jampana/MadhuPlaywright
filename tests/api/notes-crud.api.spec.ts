import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

const API_URL = 'https://practice.expandtesting.com/notes/api';

type LoginBody = { data: { token: string } };
type NoteBody = { data: { id: string; title: string; completed: boolean } };

test('user can create, read, update and delete a note', { tag: ['@api'] }, async ({ request }) => {
  const user = {
    name: 'Test User',
    email: `user-${randomUUID()}@example.com`,
    password: 'Test-pass-123',
  };

  const registerResponse = await request.post(`${API_URL}/users/register`, { data: user });
  expect(registerResponse.status()).toBe(201);

  const loginResponse = await request.post(`${API_URL}/users/login`, {
    data: { email: user.email, password: user.password },
  });
  expect(loginResponse.status()).toBe(200);
  const loginBody = (await loginResponse.json()) as LoginBody;
  const headers = { 'x-auth-token': loginBody.data.token };

  // 3. create a note: request.post(url, { headers, data: {...} }), then save its id
  const noteResponse = await request.post(`${API_URL}/notes`, {
    data: { title: 'Test Note', description: 'Test Description', category: 'Home' },
    headers,
  });
  expect(noteResponse.status()).toBe(200);
  const noteBody = (await noteResponse.json()) as NoteBody;
  const noteId = noteBody.data.id;
  // 4. read it: check the title
  const idResponse = await request.get(`${API_URL}/notes/${noteId}`, { headers });
  expect(idResponse.status()).toBe(200);
  expect(await idResponse.json()).toMatchObject({ data: { title: 'Test Note' } });

  // 5. update it: request.patch(...), check completed is true
  const updateResponse = await request.patch(`${API_URL}/notes/${noteId}`, {
    data: { completed: true },
    headers,
  });
  expect(updateResponse.status()).toBe(200);
  expect(await updateResponse.json()).toMatchObject({ data: { completed: true } });
  // 6. delete it
  const deleteResponse = await request.delete(`${API_URL}/notes/${noteId}`, { headers });
  expect(deleteResponse.status()).toBe(200);
  // 7. delete the user
  const deleteUserResponse = await request.delete(`${API_URL}/users/delete-account`, { headers });
  expect(deleteUserResponse.status()).toBe(200);
});
