const assert = require("node:assert/strict");
const { addTax, applyDiscount } = require("../src/price");

describe("price", () => {
  it("applies a discount", () => {
    assert.equal(applyDiscount(200, 10), 180);
  });
  it("rejects a discount above 100", () => {
    assert.throws(() => applyDiscount(10, 120), RangeError);
  });
  it("adds tax", () => {
    assert.equal(addTax(100, 0.2), 120);
  });
});
