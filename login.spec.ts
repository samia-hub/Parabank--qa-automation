import { test, expect } from '@playwright/test';

test('connexion ParaBank', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').fill('john');
  await page.locator('input[name="password"]').fill('demo');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
});

test('connexion refusée avec de mauvais identifiants', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');
  await page.locator('input[name="username"]').fill('utilisateur_inconnu');
  await page.locator('input[name="password"]').fill('mauvais_mot_de_passe');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByText('An internal error has occurred and has been logged.')).toBeAttached();
});
