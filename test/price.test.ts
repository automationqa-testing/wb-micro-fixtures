import { describe, expect, it } from "vitest";
import { addTax, applyDiscount } from "../src/price";

describe("price", () => {
  it("applies a discount", () => {
    expect(applyDiscount(200, 10)).toBe(180);
  });
  it("rejects a discount above 100", () => {
    expect(() => applyDiscount(10, 120)).toThrow(RangeError);
  });
  it("adds tax", () => {
    expect(addTax(100, 0.2)).toBe(120);
  });
});
