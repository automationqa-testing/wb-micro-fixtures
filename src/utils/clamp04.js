"use strict";

// PLANTED for TDL-204: one of 6 files in src/utils.
function clamp04(value) {
  if (value < 0) {
    return 0;
  }
  return value > 40 ? 40 : value;
}

module.exports = { clamp04 };
