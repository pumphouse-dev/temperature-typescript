import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { celsiusToFahrenheit, getTemperatures } from '../src/temperatures';

describe('celsiusToFahrenheit', () => {
  it('converts freezing point of water accurately', () => {
    assert.strictEqual(celsiusToFahrenheit(0), 32);
  });

  it('converts boiling point of water accurately', () => {
    assert.strictEqual(celsiusToFahrenheit(100), 212);
  });

  it('converts equal point (-40) accurately', () => {
    assert.strictEqual(celsiusToFahrenheit(-40), -40);
  });

  it('converts Tokyo base temperature (18 C) to 64.4 F', () => {
    assert.strictEqual(celsiusToFahrenheit(18), 64.4);
  });

  it('converts London base temperature (12 C) to 53.6 F', () => {
    assert.strictEqual(celsiusToFahrenheit(12), 53.6);
  });

  it('converts New York base temperature (15 C) to 59 F', () => {
    assert.strictEqual(celsiusToFahrenheit(15), 59);
  });

  it('rounds fractional Fahrenheit values to one decimal place', () => {
    assert.strictEqual(celsiusToFahrenheit(21.5), 70.7);
  });
});

describe('getTemperatures', () => {
  it('returns exactly three cities', () => {
    const list = getTemperatures();
    assert.strictEqual(list.length, 3);
  });

  it('includes Tokyo, London, and New York with complete fields', () => {
    const list = getTemperatures();
    const ids = list.map((c) => c.id);
    assert.deepStrictEqual(ids, ['tokyo', 'london', 'new-york']);

    for (const city of list) {
      assert.ok(city.id.length > 0);
      assert.ok(city.name.length > 0);
      assert.ok(city.country.length > 0);
      assert.strictEqual(typeof city.temperatureC, 'number');
      assert.strictEqual(typeof city.temperatureF, 'number');
      assert.strictEqual(city.temperatureF, celsiusToFahrenheit(city.temperatureC));
      assert.match(city.updatedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    }
  });

  it('uses custom timestamp when supplied', () => {
    const customTime = '2025-01-01T00:00:00.000Z';
    const list = getTemperatures(customTime);
    for (const city of list) {
      assert.strictEqual(city.updatedAt, customTime);
    }
  });
});
