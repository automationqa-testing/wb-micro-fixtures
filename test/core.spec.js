const assert = require("node:assert/strict");
const path = require("node:path");

describe("core scores (30 modules)", () => {
  for (let n = 1; n <= 30; n += 1) {
    const nn = String(n).padStart(2, "0");
    it(`score${nn} doubles values above ${n}`, () => {
      const mod = require(path.join(__dirname, "..", "src", "core", `score${nn}.js`));
      assert.equal(mod[`score${nn}`]([n, n + 1]), n + (n + 1) * 2);
    });
  }
});
