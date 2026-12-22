"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp05(value) {
  if (value < 0) {
    return 0;
  }
  return value > 50 ? 50 : value;
}

module.exports = { clamp05 };
