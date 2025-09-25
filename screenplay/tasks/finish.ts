import { expect } from '@playwright/test';
import { Actor } from '../actors/actor';

export const Finish = () => async (actor: Actor) => {
  const { page } = actor;
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
};