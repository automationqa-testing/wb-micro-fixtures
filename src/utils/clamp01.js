"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp01(value) {
  if (value < 0) {
    return 0;
  }
  return value > 10 ? 10 : value;
}

module.exports = { clamp01 };
