import { expect } from '@playwright/test';
import { Actor } from '../actors/actor';

export const Login = (username: string, password: string) => async (actor: Actor) => {
  const { page } = actor;
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
};