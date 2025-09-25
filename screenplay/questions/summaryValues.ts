import { Actor } from '../actors/actor';

export interface SummaryValues {
  subtotal: number;
  tax: number;
  total: number;
}

export const Summary = async (actor: Actor): Promise<SummaryValues> => {
  const subtotalText = await actor.page.locator('.summary_subtotal_label').textContent();
  const subtotal = parseFloat(subtotalText!.replace('Item total: $', ''));

  const taxText = await actor.page.locator('.summary_tax_label').textContent();
  const tax = parseFloat(taxText!.replace('Tax: $', ''));

  const totalText = await actor.page.locator('.summary_total_label').textContent();
  const total = parseFloat(totalText!.replace('Total: $', ''));

  return { subtotal, tax, total };
};