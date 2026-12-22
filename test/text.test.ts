import { describe, expect, it } from "vitest";
import { slugify, truncate } from "../src/text";

describe("text", () => {
  it("slugifies", () => {
    expect(slugify("  Hello, World! ")).toBe("hello-world");
  });
  it("truncates long text", () => {
    expect(truncate("abcdef", 4)).toBe("abc\u2026");
  });
});
