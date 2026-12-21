import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WeatherForecast } from '../models/weather-forecast.model';

/**
 * Handles API communication for weather forecast data.
 */
@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private readonly endpoint = '/weatherforecast';

  constructor(private readonly http: HttpClient) {}

  getForecasts(days = 7): Observable<WeatherForecast[]> {
    return this.http.get<WeatherForecast[]>(`${this.endpoint}?days=${days}`);
  }
}
