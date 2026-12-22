"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp06(value) {
  if (value < 0) {
    return 0;
  }
  return value > 60 ? 60 : value;
}

module.exports = { clamp06 };
