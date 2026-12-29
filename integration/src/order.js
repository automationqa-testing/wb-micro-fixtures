"use strict";

const deprecate = require("depd")("wb-two-units-integration");
const inherits = require("inherits");
const vary = require("vary");

function OrderError(message) {
  Error.call(this);
  this.message = message;
}
inherits(OrderError, Error);

function formatOrder(order) {
  if (!order || !order.id) {
    throw new OrderError("an order needs an id");
  }
  return `Order ${order.id}: ${order.quantity} x ${order.product}`;
}

function varyHeader(header) {
  return vary.append(header, "Accept");
}

const printOrder = deprecate.function(formatOrder, "use formatOrder");

module.exports = { OrderError, formatOrder, printOrder, varyHeader };
