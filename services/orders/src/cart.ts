import { addTax, applyDiscount, Money } from "../../../packages/domain/src/price";

export interface Line {
  sku: string;
  unitPrice: Money;
  quantity: number;
}

export function subtotal(lines: Line[]): Money {
  let total = 0;
  for (const line of lines) {
    if (line.quantity <= 0) {
      continue;
    }
    total += line.unitPrice * line.quantity;
  }
  return total;
}

export function checkoutTotal(lines: Line[], discountPercent: number, taxRate: number): Money {
  const discounted = applyDiscount(subtotal(lines), discountPercent);
  return addTax(discounted, taxRate);
}
