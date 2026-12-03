'use strict';

// Entidad de dominio pura: no depende de ninguna otra capa.
class HealthStatus {
  constructor({ status, timestamp, uptime }) {
    if (!(timestamp instanceof Date) || Number.isNaN(timestamp.getTime())) {
      throw new TypeError('timestamp debe ser una fecha válida');
    }
    if (typeof uptime !== 'number' || uptime < 0) {
      throw new TypeError('uptime debe ser un número >= 0');
    }
    this.status = status;
    this.timestamp = timestamp;
    this.uptime = uptime;
  }

  static ok({ timestamp, uptime }) {
    return new HealthStatus({ status: HealthStatus.OK, timestamp, uptime });
  }

  toJSON() {
    return {
      status: this.status,
      timestamp: this.timestamp.toISOString(),
      uptime: this.uptime,
    };
  }
}

HealthStatus.OK = 'ok';

module.exports = { HealthStatus };
