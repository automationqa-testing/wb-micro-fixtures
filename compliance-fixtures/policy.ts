// PLANTED for TDL-165: a file in a fixtures folder outside every workspace member. stryker-ts must NOT mutate it.
export const policy = { maxDiscountPercent: 50, taxRate: 0.2 };

export function withinPolicy(percent: number): boolean {
  return percent >= 0 && percent <= policy.maxDiscountPercent;
}
