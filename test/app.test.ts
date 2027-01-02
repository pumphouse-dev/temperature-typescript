import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import path from 'node:path';
import { createApp } from '../src/app';
import { CityTemperature } from '../src/types';

describe('HTTP Application Integration Tests', () => {
  const publicDir = path.resolve(__dirname, '../../public');
  const app = createApp(publicDir);

  describe('GET /', () => {
    it('serves the application entry page with HTTP status 200 and title', async () => {
      const response = await request(app).get('/');
      assert.strictEqual(response.status, 200);
      assert.match(response.headers['content-type'] ?? '', /text\/html/);
      assert.match(response.text, /temperature-typescript/i);
    });
  });

  describe('GET /health', () => {
    it('returns status 200 and ok json payload', async () => {
      const response = await request(app).get('/health');
      assert.strictEqual(response.status, 200);
      assert.match(response.headers['content-type'] ?? '', /application\/json/);
      assert.deepStrictEqual(response.body, { status: 'ok' });
    });

    it('rejects POST /health with 405 Method Not Allowed', async () => {
      const response = await request(app).post('/health');
      assert.strictEqual(response.status, 405);
      assert.deepStrictEqual(response.body, { error: 'Method Not Allowed' });
    });
  });

  describe('GET /api/temperatures', () => {
    it('returns status 200 and an array of three cities with expected fields', async () => {
      const response = await request(app).get('/api/temperatures');
      assert.strictEqual(response.status, 200);
      assert.match(response.headers['content-type'] ?? '', /application\/json/);
      assert.ok(Array.isArray(response.body));
      assert.strictEqual(response.body.length, 3);

      const expectedCities = [
        { id: 'tokyo', name: 'Tokyo', country: 'Japan' },
        { id: 'london', name: 'London', country: 'United Kingdom' },
        { id: 'new-york', name: 'New York', country: 'United States' },
      ];

      for (let i = 0; i < expectedCities.length; i++) {
        const city: CityTemperature = response.body[i];
        const expected = expectedCities[i];
        assert.strictEqual(city.id, expected.id);
        assert.strictEqual(city.name, expected.name);
        assert.strictEqual(city.country, expected.country);
        assert.strictEqual(typeof city.temperatureC, 'number');
        assert.strictEqual(typeof city.temperatureF, 'number');

        // Check accurate mathematical conversion: F = (C * 9 / 5) + 32
        const expectedF = Math.round(((city.temperatureC * 9) / 5 + 32) * 10) / 10;
        assert.strictEqual(city.temperatureF, expectedF);
        assert.ok(typeof city.updatedAt === 'string');
      }
    });

    it('rejects POST /api/temperatures with 405 Method Not Allowed', async () => {
      const response = await request(app).post('/api/temperatures');
      assert.strictEqual(response.status, 405);
      assert.deepStrictEqual(response.body, { error: 'Method Not Allowed' });
    });
  });

  describe('Unknown routes', () => {
    it('returns status 404 with JSON payload for unknown paths', async () => {
      const response = await request(app).get('/api/unknown');
      assert.strictEqual(response.status, 404);
      assert.match(response.headers['content-type'] ?? '', /application\/json/);
      assert.deepStrictEqual(response.body, { error: 'Not Found' });
    });

    it('returns status 404 with JSON payload for undefined root paths', async () => {
      const response = await request(app).get('/does-not-exist');
      assert.strictEqual(response.status, 404);
      assert.deepStrictEqual(response.body, { error: 'Not Found' });
    });
  });
});
