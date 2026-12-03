'use strict';

const request = require('supertest');
const { createApp } = require('../src/infrastructure/app');
const { GetHealthStatus } = require('../src/application/GetHealthStatus');
const { loadConfig } = require('../src/infrastructure/config');

describe('GET /health', () => {
  it('responde 200 con status ok, timestamp ISO y uptime', async () => {
    const res = await request(createApp()).get('/health');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.body.status).toBe('ok');
    expect(new Date(res.body.timestamp).toISOString()).toBe(res.body.timestamp);
    expect(typeof res.body.uptime).toBe('number');
    expect(res.body.uptime).toBeGreaterThanOrEqual(0);
  });

  it('usa el reloj y el uptime del caso de uso', async () => {
    const getHealthStatus = new GetHealthStatus({
      now: () => new Date('2026-01-01T00:00:00.000Z'),
      uptime: () => 42,
    });
    const res = await request(createApp({ getHealthStatus })).get('/health');

    expect(res.body).toEqual({ status: 'ok', timestamp: '2026-01-01T00:00:00.000Z', uptime: 42 });
  });
});

describe('loadConfig', () => {
  it('usa 3000 si no hay PORT', () => {
    expect(loadConfig({}).port).toBe(3000);
  });

  it('lee PORT del entorno', () => {
    expect(loadConfig({ PORT: '4000' }).port).toBe(4000);
  });
});
