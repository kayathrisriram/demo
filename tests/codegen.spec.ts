import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&dsh=S-1743953832%3A1762322005004075&emr=1&followup=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&ifkv=ARESoU0CaQisZl9gLHHS8pX8OT5aD3BtmVj3vxPJTcWLFFo5ra4u3H1iCBApBW34B5PWsZDYMddl&osid=1&passive=1209600&service=mail&flowName=GlifWebSignIn&flowEntry=ServiceLogin');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.getByText('For my personal use').click();
  await page.getByRole('textbox', { name: 'First name' }).fill('hi ');
  await page.getByRole('textbox', { name: 'First name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last name (optional)' }).fill('welcome');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('combobox', { name: 'Month' }).locator('div').click();
  await page.getByRole('textbox', { name: 'Day' }).click();
});