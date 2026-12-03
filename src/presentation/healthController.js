'use strict';

function createHealthController(getHealthStatus) {
  return function healthController(req, res) {
    res.status(200).json(getHealthStatus.execute().toJSON());
  };
}

module.exports = { createHealthController };
