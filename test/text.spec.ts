import { strict as assert } from "node:assert";
import { slugify, truncate } from "../src/text";

describe("text", () => {
  it("slugifies", () => {
    assert.equal(slugify("  Hello, World! "), "hello-world");
  });
  it("truncates long text", () => {
    assert.equal(truncate("abcdef", 4), "abc\u2026");
  });
});
