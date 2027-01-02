export interface CityTemperature {
  id: string;
  name: string;
  country: string;
  temperatureC: number;
  temperatureF: number;
  updatedAt: string;
}

export type TemperatureUnit = 'C' | 'F';
