import { describe, expect, it } from "vitest";
import { isMissing, parseLoose, sameId } from "../src/compare";

describe("compare", () => {
  it("compares an id with its text form", () => {
    expect(sameId(7, "7")).toBe(true);
  });
  it("parses JSON", () => {
    expect(parseLoose('{"a":1}')).toEqual({ a: 1 });
  });
  it("treats undefined as missing", () => {
    expect(isMissing(undefined)).toBe(true);
  });
});
