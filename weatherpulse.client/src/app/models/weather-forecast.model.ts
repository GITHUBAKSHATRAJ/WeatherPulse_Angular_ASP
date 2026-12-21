/**
 * Represents a single daily weather forecast returned by the API.
 */
export interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}
