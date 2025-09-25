import { test, expect } from '@playwright/test';
import { Actor } from '../screenplay/actors/actor';
import { Login } from '../screenplay/tasks/login';
import { AddProducts } from '../screenplay/tasks/addProducts';
import { Checkout } from '../screenplay/tasks/checkout';
import { Finish } from '../screenplay/tasks/finish';
import { ItemCount } from '../screenplay/questions/itemCount';
import { CartSubtotal } from '../screenplay/questions/cartSubtotal';
import { Summary } from '../screenplay/questions/summaryValues';

test('Flujo agregar al carrito', async ({ page }) => {
  const user = new Actor('Juliana', page);

  await user.attemptsTo(
    Login('error_user', 'secret_sauce'),
    AddProducts(['sauce-labs-fleece-jacket', 'sauce-labs-backpack'])
  );

  const items = await user.asks(ItemCount);
  expect(items).toBe(2);

  const subtotalCalc = await user.asks(CartSubtotal);

  await user.attemptsTo(
    Checkout('Juliana', 'Paez', '632001')
  );

  const summary = await user.asks(Summary);

  // validar subtotal
  expect(summary.subtotal).toBeCloseTo(subtotalCalc, 2);

  // validar tax no vacío y > 0
  expect(summary.tax).toBeGreaterThan(0);

  // validar total = subtotal + tax
  expect(summary.total).toBeCloseTo(summary.subtotal + summary.tax, 2);

  await user.attemptsTo(Finish());
});

//El caso indica que la funcionalidad no es correcta, puesto que al intentar agregar el producto sauce-labs-fleece-jacket, este no se agrega al carrito 