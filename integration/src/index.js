"use strict";

const escapeHtml = require("escape-html");
const ms = require("ms");
const once = require("once");
const { formatOrder } = require("./order");

function describeOrder(order) {
  return `${escapeHtml(formatOrder(order))} (valid for ${ms(order.validForMs, { long: true })})`;
}

function notifyOnce(send) {
  return once((order) => send(describeOrder(order)));
}

module.exports = { describeOrder, notifyOnce };
