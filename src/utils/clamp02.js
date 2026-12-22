"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp02(value) {
  if (value < 0) {
    return 0;
  }
  return value > 20 ? 20 : value;
}

module.exports = { clamp02 };
