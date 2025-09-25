import { Actor } from '../actors/actor';

export const CartSubtotal = async (actor: Actor): Promise<number> => {
  const prices = await actor.page.locator('.inventory_item_price').allTextContents();
  return prices
    .map(price => parseFloat(price.replace('$', '')))
    .reduce((acc, curr) => acc + curr, 0);
};