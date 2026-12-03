'use strict';

const express = require('express');
const { GetHealthStatus } = require('../application/GetHealthStatus');
const { createHealthRoutes } = require('../presentation/healthRoutes');

// Raíz de composición: crea los casos de uso y monta las rutas.
function createApp({ getHealthStatus = new GetHealthStatus() } = {}) {
  const app = express();
  app.use(createHealthRoutes({ getHealthStatus }));
  return app;
}

module.exports = { createApp };
