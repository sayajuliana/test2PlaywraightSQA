import { Actor } from '../actors/actor';

export const AddProducts = (products: string[]) => async (actor: Actor) => {
  const { page } = actor;
  for (const product of products) {
    await page.locator(`[data-test="add-to-cart-${product}"]`).click();
  }
  await page.locator('[data-test="shopping-cart-link"]').click();
};