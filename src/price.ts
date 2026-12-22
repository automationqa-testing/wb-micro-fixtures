export type Money = number;

export function applyDiscount(amount: Money, percent: number): Money {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  return Math.round(amount * (100 - percent)) / 100;
}

export function addTax(amount: Money, rate: number): Money {
  if (rate === 0) {
    return amount;
  }
  return Math.round(amount * (1 + rate) * 100) / 100;
}
