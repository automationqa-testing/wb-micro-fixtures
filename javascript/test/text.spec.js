const assert = require("node:assert/strict");
const { slugify, truncate } = require("../src/text");

describe("text", () => {
  it("slugifies", () => {
    assert.equal(slugify("  Hello, World! "), "hello-world");
  });
  it("truncates long text", () => {
    assert.equal(truncate("abcdef", 4), "abc\u2026");
  });
});
