'use strict';

/** Minimal entry so integration/ can require(`../javascript/src`). */
function createApp() {
  return { product: 'GraniteMill', service: {}, pricing: {} };
}

module.exports = { createApp };
