"use strict";

// PLANTED for TDL-204: one of 30 files in src/core (the largest folder).
function score26(values) {
  let total = 0;
  for (const value of values) {
    if (value > 26) {
      total += value * 2;
    } else {
      total += value;
    }
  }
  return total;
}

module.exports = { score26 };
