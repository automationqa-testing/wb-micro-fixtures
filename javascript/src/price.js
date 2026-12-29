"use strict";

function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  return Math.round(amount * (100 - percent)) / 100;
}

function addTax(amount, rate) {
  if (rate === 0) {
    return amount;
  }
  return Math.round(amount * (1 + rate) * 100) / 100;
}

module.exports = { applyDiscount, addTax };
