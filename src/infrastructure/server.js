'use strict';

const { createApp } = require('./app');
const { loadConfig } = require('./config');

function start(config = loadConfig()) {
  const app = createApp();
  return app.listen(config.port, () => {
    console.log(`betbros API escuchando en el puerto ${config.port}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = { start };
