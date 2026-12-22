const assert = require("node:assert/strict");
const path = require("node:path");

describe("utils clamps (6 modules)", () => {
  for (let n = 1; n <= 6; n += 1) {
    const nn = String(n).padStart(2, "0");
    it(`clamp${nn} keeps values between 0 and ${n * 10}`, () => {
      const mod = require(path.join(__dirname, "..", "src", "utils", `clamp${nn}.js`));
      assert.equal(mod[`clamp${nn}`](-5), 0);
      assert.equal(mod[`clamp${nn}`](n * 10 + 1), n * 10);
      assert.equal(mod[`clamp${nn}`](1), 1);
    });
  }
});
