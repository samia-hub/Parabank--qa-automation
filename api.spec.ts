import { test, expect } from '@playwright/test';

const API = 'https://parabank.parasoft.com/parabank/services/bank';
const json = { headers: { Accept: 'application/json' } };

test('API : comptes et transactions du client', async ({ request }) => {
  const reponse = await request.get(`${API}/customers/12212/accounts`, json);
  expect(reponse.status()).toBe(200);
  const comptes = await reponse.json();
  expect(comptes.length).toBeGreaterThan(0);
  const id = comptes[0].id;

  const compte = await request.get(`${API}/accounts/${id}`, json);
  expect(compte.status()).toBe(200);
  expect((await compte.json()).customerId).toBe(12212);

  const transactions = await request.get(`${API}/accounts/${id}/transactions`, json);
  expect(transactions.status()).toBe(200);
});

test('API : compte inexistant refusé', async ({ request }) => {
  const reponse = await request.get(`${API}/accounts/1`, json);
  expect(reponse.status()).toBe(400);
});

test('API : client 12212', async ({ request }) => {
  const reponse = await request.get(`${API}/customers/12212`, json);
  expect(reponse.status()).toBe(200);
  expect((await reponse.json()).id).toBe(12212);
});
