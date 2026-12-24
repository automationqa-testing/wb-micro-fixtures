import { describe, expect, it } from "vitest";
import { checkoutTotal, subtotal } from "../src/cart";

describe("cart", () => {
  const lines = [
    { sku: "a", unitPrice: 10, quantity: 2 },
    { sku: "b", unitPrice: 5, quantity: 0 },
  ];
  it("skips lines with no quantity", () => {
    expect(subtotal(lines)).toBe(20);
  });
  it("computes the checkout total", () => {
    expect(checkoutTotal(lines, 50, 0)).toBe(10);
  });
});
  
