'use strict';

const { HealthStatus } = require('../domain/HealthStatus');

// Caso de uso: solo depende de domain. El reloj y el uptime se inyectan.
class GetHealthStatus {
  constructor({ now = () => new Date(), uptime = () => process.uptime() } = {}) {
    this.now = now;
    this.uptime = uptime;
  }

  execute() {
    return HealthStatus.ok({ timestamp: this.now(), uptime: this.uptime() });
  }
}

module.exports = { GetHealthStatus };
