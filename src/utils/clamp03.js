"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp03(value) {
  if (value < 0) {
    return 0;
  }
  return value > 30 ? 30 : value;
}

module.exports = { clamp03 };
