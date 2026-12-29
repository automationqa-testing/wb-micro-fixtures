const assert = require("node:assert/strict");
const { checkoutTotal, subtotal } = require("../src/cart");

describe("cart", () => {
  const lines = [
    { sku: "a", unitPrice: 10, quantity: 2 },
    { sku: "b", unitPrice: 5, quantity: 0 },
  ];
  it("skips lines with no quantity", () => {
    assert.equal(subtotal(lines), 20);
  });
  it("computes the checkout total", () => {
    assert.equal(checkoutTotal(lines, 50, 0), 10);
  });
});
