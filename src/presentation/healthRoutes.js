'use strict';

const { Router } = require('express');
const { createHealthController } = require('./healthController');

function createHealthRoutes({ getHealthStatus }) {
  const router = Router();
  router.get('/health', createHealthController(getHealthStatus));
  return router;
}

module.exports = { createHealthRoutes };
