// PLANTED for TDL-165: a fixture file inside a product folder. stryker-ts must NOT mutate it (name contains "fixture").
export const sampleLines = [
  { sku: "fixture-a", unitPrice: 10, quantity: 2 },
  { sku: "fixture-b", unitPrice: 3, quantity: 1 },
];

export function fixtureTotal(): number {
  return sampleLines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}
