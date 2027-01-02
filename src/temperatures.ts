import { CityTemperature } from './types';

export function celsiusToFahrenheit(celsius: number): number {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return Math.round(fahrenheit * 10) / 10;
}

export interface CityBase {
  id: string;
  name: string;
  country: string;
  temperatureC: number;
}

export const CITIES: readonly CityBase[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    temperatureC: 18,
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    temperatureC: 12,
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    temperatureC: 15,
  },
];

export function getTemperatures(timestamp?: string): CityTemperature[] {
  const updatedAt = timestamp ?? new Date().toISOString();
  return CITIES.map((city) => ({
    id: city.id,
    name: city.name,
    country: city.country,
    temperatureC: city.temperatureC,
    temperatureF: celsiusToFahrenheit(city.temperatureC),
    updatedAt,
  }));
}
