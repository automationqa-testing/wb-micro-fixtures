"use strict";

const { addTax, applyDiscount } = require("./price");

function subtotal(lines) {
  let total = 0;
  for (const line of lines) {
    if (line.quantity <= 0) {
      continue;
    }
    total += line.unitPrice * line.quantity;
  }
  return total;
}

function checkoutTotal(lines, discountPercent, taxRate) {
  const discounted = applyDiscount(subtotal(lines), discountPercent);
  return addTax(discounted, taxRate);
}

module.exports = { subtotal, checkoutTotal };
