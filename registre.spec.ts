import { test, expect } from '@playwright/test';

test('register ParaBank', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/register.htm');
  await page.locator('[id="customer.firstName"]').fill('Samia');
  await page.locator('[id="customer.lastName"]').fill('Lafi');
  await page.locator('[id="customer.address.street"]').fill('12 rue Test');
  await page.locator('[id="customer.address.city"]').fill('Tunis');
  await page.locator('[id="customer.address.state"]').fill('Tunis');
  await page.locator('[id="customer.address.zipCode"]').fill('1000');
  await page.locator('[id="customer.phoneNumber"]').fill('12345678');
  await page.locator('[id="customer.ssn"]').fill('123456');
  await page.locator('[id="customer.username"]').fill(`samia${Date.now()}`);
  await page.locator('[id="customer.password"]').fill('Test1234');
  await page.locator('[id="repeatedPassword"]').fill('Test1234');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.getByText('Your account was created successfully')).toBeVisible();
});