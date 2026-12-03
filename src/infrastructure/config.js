'use strict';

const DEFAULT_PORT = 3000;

function loadConfig(env = process.env) {
  const port = Number.parseInt(env.PORT, 10);
  return { port: Number.isInteger(port) && port > 0 ? port : DEFAULT_PORT };
}

module.exports = { loadConfig, DEFAULT_PORT };
