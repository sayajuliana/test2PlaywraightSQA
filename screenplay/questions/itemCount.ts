import { Actor } from '../actors/actor';

export const ItemCount = async (actor: Actor): Promise<number> => {
  return actor.page.locator('.cart_item').count();
};